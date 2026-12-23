// Shared security helpers used across the auth flow.
const crypto = require("crypto")

// ----------------------------------------------------------------------------
// NoSQL-injection protection
// ----------------------------------------------------------------------------
// express.json() turns a body like {"token": {"$ne": null}} into a real object.
// If that object is passed straight into a Mongoose filter, the "$ne" becomes a
// query operator and matches documents the caller should never reach (this was
// exploitable in the reset-password flow). This middleware recursively deletes
// any key that starts with "$" or contains "." from req.body, req.query and
// req.params, so user input can never be interpreted as a MongoDB operator.
function stripMongoOperators(value) {
  if (Array.isArray(value)) {
    value.forEach(stripMongoOperators)
  } else if (value && typeof value === "object") {
    for (const key of Object.keys(value)) {
      if (key.startsWith("$") || key.includes(".")) {
        delete value[key]
      } else {
        stripMongoOperators(value[key])
      }
    }
  }
  return value
}

exports.sanitizeInput = (req, res, next) => {
  stripMongoOperators(req.body)
  stripMongoOperators(req.params)
  // req.query is a getter in some Express versions, so sanitise it in place.
  stripMongoOperators(req.query)
  next()
}

// Defence in depth: auth controllers additionally require these fields to be
// plain strings, so even if the global middleware is removed later, an object
// can never reach a query.
exports.isNonEmptyString = (value) =>
  typeof value === "string" && value.trim().length > 0

// ----------------------------------------------------------------------------
// Password policy
// ----------------------------------------------------------------------------
// Returns an error message, or null when the password is acceptable.
// The 72-byte upper bound exists because bcrypt silently ignores anything
// beyond 72 bytes, so longer passwords would give a false sense of strength.
exports.validatePassword = (password) => {
  if (typeof password !== "string") return "Password is required"
  if (password.length < 8) return "Password must be at least 8 characters long"
  if (Buffer.byteLength(password, "utf8") > 72)
    return "Password must be at most 72 bytes long"
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password))
    return "Password must contain at least one letter and one number"
  return null
}

// ----------------------------------------------------------------------------
// Reset-token hashing
// ----------------------------------------------------------------------------
// Only a SHA-256 hash of the reset token is stored in the database; the raw
// token is sent by email only. If the database leaks, the stored hashes cannot
// be used to reset anyone's password. (SHA-256 without salt is fine here
// because the token is 160 bits of randomness and cannot be brute-forced.)
exports.hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex")
