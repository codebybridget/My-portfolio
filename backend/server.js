require("dotenv").config()

const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const nodemailer = require("nodemailer")

const authRoute = require("./routes/auth")
const adminRoute = require("./routes/admin")

const {
  getProjects,
  getProjectById
} = require("./controllers/projectController")

const app = express()

/* ================================
   DATABASE CONNECTION
================================ */

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully")
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error)
  })

/* ================================
   MIDDLEWARE
================================ */

app.use(cors())

app.use(express.json())

app.use(express.urlencoded({ extended: true }))

app.use("/uploads", express.static("uploads"))

/* ================================
   AUTHENTICATION ROUTES
================================ */

app.use("/api/auth", authRoute)

/* ================================
   ADMIN ROUTES
================================ */

app.use("/api/admin", adminRoute)

/* ================================
   PUBLIC PROJECT ROUTES
================================ */

// Get all projects
app.get("/api/projects", getProjects)

// Get a single project
app.get("/api/projects/:id", getProjectById)

/* ================================
   ROOT ROUTE
================================ */

app.get("/", (req, res) => {
  res.status(200).send("Portfolio API is running")
})

/* ================================
   GITHUB API
================================ */

app.get("/api/github", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.github.com/users/codebybridget/repos",
      {
        headers: {
          Accept: "application/vnd.github+json"
        }
      }
    )

    if (!response.ok) {
      throw new Error("GitHub API request failed")
    }

    const data = await response.json()

    const repos = Array.isArray(data)
      ? data.slice(0, 6)
      : []

    res.status(200).json(repos)

  } catch (error) {
    console.error("GitHub API error:", error)

    res.status(500).json({
      message: "Failed to fetch GitHub repositories"
    })
  }
})

/* ================================
   CONTACT FORM
================================ */

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Please complete all contact form fields"
    })
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",

      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })

    await transporter.sendMail({
      from: process.env.EMAIL_USER,

      to: process.env.EMAIL_USER,

      replyTo: email,

      subject: `New Portfolio Message from ${name}`,

      html: `
        <h2>New Portfolio Contact Message</h2>

        <p>
          <strong>Name:</strong> ${name}
        </p>

        <p>
          <strong>Email:</strong> ${email}
        </p>

        <p>
          <strong>Message:</strong>
        </p>

        <p>${message}</p>
      `
    })

    console.log("Contact email sent successfully")

    res.status(200).json({
      success: true,
      message: "Message sent successfully"
    })

  } catch (error) {
    console.error("Contact form error:", error)

    res.status(500).json({
      success: false,
      message: "Failed to send message"
    })
  }
})

/* ================================
   ERROR HANDLING
================================ */

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  })
})

/* ================================
   SERVER
================================ */

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})