const Project = require("../models/Project")

/* GET ALL PROJECTS */

const getProjects = async (req, res) => {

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

}

/* ADD PROJECT */

const addProject = async (req, res) => {

  try {

    const newProject = new Project({
      title: req.body.title,
      description: req.body.description,
      images: req.body.images,
      tech: req.body.tech,
      github: req.body.github,
      demo: req.body.demo,
      category: req.body.category,
      stack: req.body.stack
    })

    const savedProject = await newProject.save()

    res.status(201).json({
      message: "Project added successfully",
      project: savedProject
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Failed to add project"
    })

  }

}

/* UPDATE PROJECT */

const updateProject = async (req, res) => {

  try {

    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    if (!updatedProject) {
      return res.status(404).json({
        message: "Project not found"
      })
    }

    res.json({
      message: "Project updated successfully",
      project: updatedProject
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      message: "Failed to update project"
    })

  }

}

/* DELETE PROJECT */

const deleteProject = async (req, res) => {

  try {

    const deletedProject = await Project.findByIdAndDelete(req.params.id)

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

}

module.exports = {
  getProjects,
  addProject,
  updateProject,
  deleteProject
}