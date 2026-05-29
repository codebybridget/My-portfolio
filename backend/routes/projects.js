const express = require("express")

const router = express.Router()

const Project = require("../models/Project")

/* GET ALL PROJECTS */

router.get("/", async (req, res) => {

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

/* GET SINGLE PROJECT */

router.get("/:id", async (req, res) => {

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

/* CREATE PROJECT */

router.post("/", async (req, res) => {

  try {

    const newProject = new Project({

      title: req.body.title,

      description: req.body.description,

      images: req.body.images,

      tech: req.body.tech,

      github: req.body.github,

      demo: req.body.demo,

      category: req.body.category

    })

    const savedProject = await newProject.save()

    res.status(201).json(savedProject)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Failed to create project"
    })

  }

})

/* UPDATE PROJECT */

router.put("/:id", async (req, res) => {

  try {

    const updatedProject = await Project.findByIdAndUpdate(

      req.params.id,

      {
        title: req.body.title,
        description: req.body.description,
        images: req.body.images,
        tech: req.body.tech,
        github: req.body.github,
        demo: req.body.demo,
        category: req.body.category
      },

      {
        new: true
      }

    )

    if (!updatedProject) {

      return res.status(404).json({
        message: "Project not found"
      })

    }

    res.json(updatedProject)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Failed to update project"
    })

  }

})

/* DELETE PROJECT */

router.delete("/:id", async (req, res) => {

  try {

    const deletedProject = await Project.findByIdAndDelete(
      req.params.id
    )

    if (!deletedProject) {

      return res.status(404).json({
        message: "Project not found"
      })

    }

    res.json({
      message: "Project deleted successfully"
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Failed to delete project"
    })

  }

})

module.exports = router