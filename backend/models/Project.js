const mongoose = require("mongoose")

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    images: {
      type: [String],
      default: []
    },

    tech: {
      type: [String],
      default: []
    },

    github: {
      type: String,
      default: ""
    },

    demo: {
      type: String,
      default: ""
    },

    store: {
      type: String,
      default: ""
    },

    category: {
      type: String,
      default: ""
    },

    stack: {
      frontend: { type: String, default: "" },
      backend: { type: String, default: "" },
      database: { type: String, default: "" },
      auth: { type: String, default: "" },
      architecture: { type: String, default: "" }
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model("Project", projectSchema)