// Creates (or promotes) an Admin user in the database pointed to by MONGODB_URL.
// Usage: node scripts/createAdmin.js <email> <password> [firstName] [lastName]
require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") })
const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const User = require("../models/User")
const Profile = require("../models/Profile")

async function main() {
  const [email, password, firstName = "Admin", lastName = "User"] =
    process.argv.slice(2)
  if (!email || !password) {
    console.error(
      "Usage: node scripts/createAdmin.js <email> <password> [firstName] [lastName]"
    )
    process.exit(1)
  }

  await mongoose.connect(process.env.MONGODB_URL)
  const hashedPassword = await bcrypt.hash(password, 10)

  const existing = await User.findOne({ email })
  if (existing) {
    existing.accountType = "Admin"
    existing.approved = true
    existing.password = hashedPassword
    await existing.save()
    console.log(`Updated existing user ${email} to Admin`)
  } else {
    const profile = await Profile.create({
      gender: null,
      dateOfBirth: null,
      about: null,
      contactNumber: null,
    })
    await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      accountType: "Admin",
      approved: true,
      additionalDetails: profile._id,
      image: "",
    })
    console.log(`Created Admin user ${email}`)
  }

  await mongoose.disconnect()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
