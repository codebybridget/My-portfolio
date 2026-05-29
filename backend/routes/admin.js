const express = require("express")

const router = express.Router()

const {
  getProjects,
  addProject,
  updateProject,
  deleteProject
} = require("../controllers/projectController")

/* GET ALL PROJECTS */

router.get("/projects", getProjects)

/* ADD PROJECT */

router.post("/projects", addProject)

/* UPDATE PROJECT */

router.put("/projects/:id", updateProject)

/* DELETE PROJECT */

router.delete("/projects/:id", deleteProject)

module.exports = router