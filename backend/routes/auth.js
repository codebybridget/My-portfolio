const express = require("express")
const router = express.Router()
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

const Admin = require("../models/Admin")

/* ADMIN LOGIN */

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required."
      })
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "Authentication configuration is missing."
      })
    }

    const admin = await Admin.findOne({ email })

    if (!admin) {
      return res.status(401).json({
        message: "Invalid email or password."
      })
    }

    const validPassword = await bcrypt.compare(
      password,
      admin.password
    )

    if (!validPassword) {
      return res.status(401).json({
        message: "Invalid email or password."
      })
    }

    const token = jwt.sign(
      {
        id: admin._id,
        role: "admin"
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    )

    return res.json({
      message: "Login successful",
      token
    })

  } catch (error) {
    console.error("Admin login error:", error)

    return res.status(500).json({
      message: "Login failed. Please try again."
    })
  }
})

module.exports = router