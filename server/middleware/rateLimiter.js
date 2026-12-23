// Rate limiters for the public authentication endpoints.
// Without these, an attacker could brute-force passwords on /login, guess the
// 6-digit signup OTP (only 1,000,000 combinations), or flood users' inboxes via
// /sendotp and /reset-password-token. Limits are per client IP address.
//
// NOTE: if the server runs behind a proxy/load balancer (Render, Heroku,
// Nginx...), set app.set("trust proxy", 1) in index.js, otherwise every request
// appears to come from the proxy's IP and all users share one limit.
const rateLimit = require("express-rate-limit")

const buildLimiter = (windowMinutes, max, message) =>
  rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit: max,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { success: false, message },
  })

// Login: 10 attempts per 15 minutes per IP.
exports.loginLimiter = buildLimiter(
  15,
  10,
  "Too many login attempts. Please try again in 15 minutes."
)

// Signup: limits OTP guessing, since every signup request carries one OTP guess.
exports.signupLimiter = buildLimiter(
  15,
  10,
  "Too many signup attempts. Please try again in 15 minutes."
)

// Endpoints that send an email (OTP, reset link): 5 per hour per IP to stop
// inbox flooding and abuse of our mail account.
exports.emailLimiter = buildLimiter(
  60,
  5,
  "Too many email requests. Please try again in an hour."
)

// Reset-password / change-password submissions.
exports.passwordLimiter = buildLimiter(
  15,
  10,
  "Too many password attempts. Please try again in 15 minutes."
)
