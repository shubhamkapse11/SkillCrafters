// Saves uploaded images to the local project (server/uploads/...) instead of
// Cloudinary. Files are served by Express at /uploads (see index.js).
const fs = require("fs")
const path = require("path")

const UPLOADS_ROOT = path.join(__dirname, "..", "uploads")
const PROFILE_DIR = path.join(UPLOADS_ROOT, "profile")

const ALLOWED_TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/gif": ".gif",
  "image/webp": ".webp",
}
const MAX_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB

fs.mkdirSync(PROFILE_DIR, { recursive: true })

// Base URL used to build the public link stored on the user. Set SERVER_URL in
// .env for deployments; otherwise it is derived from the incoming request.
function publicBaseUrl(req) {
  if (process.env.SERVER_URL) return process.env.SERVER_URL.replace(/\/+$/, "")
  return `${req.protocol}://${req.get("host")}`
}

// Validates and moves an express-fileupload file into uploads/profile.
// Returns the public URL of the saved file.
exports.saveProfileImage = async (file, userId, req) => {
  if (!file || Array.isArray(file)) {
    throw Object.assign(new Error("Please upload a single image file"), {
      status: 400,
    })
  }
  const ext = ALLOWED_TYPES[file.mimetype]
  if (!ext) {
    throw Object.assign(
      new Error("Only JPG, PNG, GIF or WEBP images are allowed"),
      { status: 400 }
    )
  }
  if (file.size > MAX_SIZE_BYTES) {
    throw Object.assign(new Error("Image must be 5 MB or smaller"), {
      status: 400,
    })
  }

  // Filename is built only from server-controlled values (no user input).
  const filename = `${userId}-${Date.now()}${ext}`
  await file.mv(path.join(PROFILE_DIR, filename))
  return `${publicBaseUrl(req)}/uploads/profile/${filename}`
}

// Deletes a previously saved local profile image, given its stored URL.
// Ignores external URLs (e.g. Cloudinary / generated avatars).
exports.deleteLocalProfileImage = (imageUrl) => {
  if (!imageUrl || !imageUrl.includes("/uploads/profile/")) return
  const filename = path.basename(imageUrl.split("?")[0])
  const filePath = path.join(PROFILE_DIR, filename)
  if (path.dirname(filePath) !== PROFILE_DIR) return
  fs.unlink(filePath, () => {})
}

exports.UPLOADS_ROOT = UPLOADS_ROOT
