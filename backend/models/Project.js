const mongoose = require("mongoose")

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  images: [String],

  tech: [String],

  github: String,

  demo: String,

  category: String,

  stack: {
    frontend: String,
    backend: String,
    database: String,
    auth: String,
    architecture: String
  }

}, { timestamps: true })

module.exports = mongoose.model("Project", projectSchema)