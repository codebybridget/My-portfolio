require("dotenv").config()

const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const nodemailer = require("nodemailer")

const authRoute = require("./routes/auth")
const adminRoute = require("./routes/admin")

const Project = require("./models/Project")

const app = express()

/* DATABASE */

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err))

/* MIDDLEWARE */

app.use(cors())
app.use(express.json())
app.use("/uploads", express.static("uploads"))

/* ROUTES */

app.use("/api/auth", authRoute)
app.use("/api/admin", adminRoute)

/* PROJECT ROUTES */

app.get("/api/projects", async (req, res) => {

  try {

    const projects = await Project.find().sort({
      createdAt: -1
    })

    res.json(projects)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Failed to fetch projects"
    })

  }

})

app.get("/api/projects/:id", async (req, res) => {

  try {

    const project = await Project.findById(req.params.id)

    if (!project) {

      return res.status(404).json({
        message: "Project not found"
      })

    }

    res.json(project)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Failed to fetch project"
    })

  }

})

/* ROOT */

app.get("/", (req, res) => {
  res.send("Portfolio API is running")
})

/* GITHUB API */

app.get("/api/github", async (req, res) => {

  try {

    const response = await fetch(
      "https://api.github.com/users/codebybridget/repos"
    )

    const data = await response.json()

    const repos = data.slice(0, 6)

    res.json(repos)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Failed to fetch GitHub repos"
    })

  }

})

/* CONTACT FORM */

app.post("/api/contact", async (req, res) => {

  const { name, email, message } = req.body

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

    console.log("Email sent successfully")

    res.json({
      success: true,
      message: "Message sent successfully"
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      success: false,
      message: "Failed to send message"
    })

  }

})

/* SERVER */

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`)

})