const mongoose = require("mongoose")
const Project = require("../models/Project")
const cloudinary = require("../config/cloudinary")

/* =====================================
   CLOUDINARY IMAGE UPLOAD
===================================== */

const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "portfolio-projects",
        resource_type: "image"
      },
      (error, result) => {
        if (error) {
          return reject(error)
        }

        if (!result || !result.secure_url) {
          return reject(new Error("Cloudinary image upload failed"))
        }

        resolve(result.secure_url)
      }
    )

    stream.end(file.buffer)
  })
}

/* =====================================
   DATA PARSING HELPERS
===================================== */

const parseArray = (value) => {
  if (Array.isArray(value)) {
    return value
  }

  if (!value) {
    return []
  }

  try {
    const parsed = JSON.parse(value)

    return Array.isArray(parsed) ? parsed : []
  } catch {
    return value
      .split(",")
      .map(item => item.trim())
      .filter(Boolean)
  }
}

const parseObject = (value) => {
  if (!value) {
    return {}
  }

  if (typeof value === "object") {
    return value
  }

  try {
    return JSON.parse(value)
  } catch {
    return {}
  }
}

const validateProject = (title, description) => {
  if (!title || !title.trim()) {
    return "Project title is required"
  }

  if (!description || !description.trim()) {
    return "Project description is required"
  }

  return null
}

/* =====================================
   GET ALL PROJECTS
===================================== */

exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .sort({ createdAt: -1 })

    return res.status(200).json(projects)

  } catch (error) {
    console.error("Get projects error:", error)

    return res.status(500).json({
      message: "Unable to fetch projects",
      error: error.message
    })
  }
}

/* =====================================
   GET SINGLE PROJECT
===================================== */

exports.getProjectById = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid project ID"
      })
    }

    const project = await Project.findById(id)

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      })
    }

    return res.status(200).json(project)

  } catch (error) {
    console.error("Get single project error:", error)

    return res.status(500).json({
      message: "Unable to fetch project",
      error: error.message
    })
  }
}

/* =====================================
   ADD NEW PROJECT
===================================== */

exports.addProject = async (req, res) => {
  try {
    const {
      title,
      description,
      github,
      demo,
      store,
      category
    } = req.body

    const validationError = validateProject(
      title,
      description
    )

    if (validationError) {
      return res.status(400).json({
        message: validationError
      })
    }

    const uploadedImages = []

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const imageUrl = await uploadToCloudinary(file)

        uploadedImages.push(imageUrl)
      }
    }

    const project = await Project.create({
      title: title.trim(),
      description: description.trim(),

      images: uploadedImages,

      tech: parseArray(req.body.tech),

      github: github || "",
      demo: demo || "",
      store: store || "",
      category: category || "",

      stack: parseObject(req.body.stack)
    })

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      project
    })

  } catch (error) {
    console.error("Add project error:", error)

    return res.status(500).json({
      success: false,
      message: "Unable to create project",
      error: error.message
    })
  }
}

/* =====================================
   UPDATE PROJECT
===================================== */

exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid project ID"
      })
    }

    const project = await Project.findById(id)

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      })
    }

    const title = req.body.title ?? project.title

    const description =
      req.body.description ?? project.description

    const validationError = validateProject(
      title,
      description
    )

    if (validationError) {
      return res.status(400).json({
        message: validationError
      })
    }

    /*
      Preserve the images selected by Admin.
      New uploaded images are added to them.
    */

    let existingImages

    if (req.body.existingImages !== undefined) {
      existingImages = parseArray(req.body.existingImages)
    } else {
      existingImages = project.images || []
    }

    const uploadedImages = []

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const imageUrl = await uploadToCloudinary(file)

        uploadedImages.push(imageUrl)
      }
    }

    project.title = title.trim()

    project.description = description.trim()

    project.images = [
      ...existingImages,
      ...uploadedImages
    ]

    project.tech =
      req.body.tech !== undefined
        ? parseArray(req.body.tech)
        : project.tech

    project.github =
      req.body.github ?? project.github

    project.demo =
      req.body.demo ?? project.demo

    project.store =
      req.body.store ?? project.store

    project.category =
      req.body.category ?? project.category

    project.stack =
      req.body.stack !== undefined
        ? parseObject(req.body.stack)
        : project.stack

    await project.save()

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project
    })

  } catch (error) {
    console.error("Update project error:", error)

    return res.status(500).json({
      success: false,
      message: "Unable to update project",
      error: error.message
    })
  }
}

/* =====================================
   DELETE PROJECT
===================================== */

exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid project ID"
      })
    }

    const project = await Project.findByIdAndDelete(id)

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      })
    }

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully"
    })

  } catch (error) {
    console.error("Delete project error:", error)

    return res.status(500).json({
      success: false,
      message: "Unable to delete project",
      error: error.message
    })
  }
}