const express = require("express")
const jwt = require("jsonwebtoken")

const upload = require("../middleware/upload")

const {
  getProjects,
  addProject,
  updateProject,
  deleteProject
} = require("../controllers/projectController")

const router = express.Router()

/* =====================================
   ADMIN AUTHENTICATION
===================================== */

const verifyAdmin = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please log in."
      })
    }

    const token = authHeader.split(" ")[1]

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    )

    if (decoded.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access required."
      })
    }

    req.admin = decoded

    next()

  } catch (error) {
    console.error("Admin authentication error:", error.message)

    return res.status(401).json({
      success: false,
      message: "Your session is invalid or expired. Please log in again."
    })
  }
}

/* =====================================
   GET ALL PROJECTS
===================================== */

router.get(
  "/projects",
  verifyAdmin,
  getProjects
)

/* =====================================
   ADD NEW PROJECT
===================================== */

router.post(
  "/projects",
  verifyAdmin,
  upload.array("images", 8),
  addProject
)

/* =====================================
   UPDATE PROJECT
===================================== */

router.put(
  "/projects/:id",
  verifyAdmin,
  upload.array("images", 8),
  updateProject
)

/* =====================================
   DELETE PROJECT
===================================== */

router.delete(
  "/projects/:id",
  verifyAdmin,
  deleteProject
)

module.exports = router