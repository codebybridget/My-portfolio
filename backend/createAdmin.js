require("dotenv").config()

const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const Admin = require("./models/Admin")

async function resetAdminPassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    console.log("MongoDB connected")

    const email = process.env.ADMIN_EMAIL
    const password = process.env.ADMIN_PASSWORD

    if (!email || !password) {
      throw new Error("Admin email or password is missing from .env")
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const admin = await Admin.findOneAndUpdate(
      { email: email.trim().toLowerCase() },
      { password: hashedPassword },
      { new: true }
    )

    if (!admin) {
      console.log("Admin account not found.")
      return
    }

    console.log("Admin password updated successfully.")

  } catch (error) {
    console.error("Password reset failed:", error.message)
  } finally {
    await mongoose.disconnect()
  }
}

resetAdminPassword()