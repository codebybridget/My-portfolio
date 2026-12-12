import { useParams, Link } from "react-router-dom"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"

import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"

import { API_URL } from "../services/api"

function ProjectPage() {
  const { id } = useParams()

  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true)
        setError("")

        const res = await fetch(`${API_URL}/api/projects/${id}`)

        if (!res.ok) {
          throw new Error("Project not found")
        }

        const data = await res.json()
        setProject(data)

      } catch (error) {
        console.error("Error loading project:", error)
        setError("Project not found")
        setProject(null)

      } finally {
        setLoading(false)
      }
    }

    fetchProject()
  }, [id])

  if (loading) {
    return (
      <div className="py-32 text-center text-gray-300">
        Loading project...
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="py-32 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Project not found
        </h2>

        <p className="text-gray-400 mb-6">
          The project may have been removed or is currently unavailable.
        </p>

        <Link
          to="/"
          className="text-blue-400 hover:text-blue-300"
        >
          Back to home
        </Link>
      </div>
    )
  }

  const slides = project.images?.map((img) => ({
    src: img
  })) || []

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-5xl mx-auto py-24 px-6"
    >
      <Link
        to="/"
        className="inline-block text-blue-400 hover:text-blue-300 mb-8"
      >
        ← Back to projects
      </Link>

      <h1 className="text-4xl md:text-5xl font-bold mb-6">
        {project.title}
      </h1>

      {/* IMAGE GALLERY */}

      {project.images?.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {project.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`${project.title} screenshot ${i + 1}`}
              onClick={() => {
                setIndex(i)
                setOpen(true)
              }}
              className="rounded-xl cursor-pointer hover:opacity-80 transition w-full h-72 object-cover"
            />
          ))}
        </div>
      )}

      {/* LIGHTBOX */}

      {slides.length > 0 && (
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          index={index}
          slides={slides}
        />
      )}

      {/* DESCRIPTION */}

      <div className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">
          About This Project
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* TECH STACK */}

      {project.tech?.length > 0 && (
        <div className="mb-10">
          <h2 className="text-2xl font-semibold mb-5">
            Technologies Used
          </h2>

          <div className="flex flex-wrap gap-3">
            {project.tech.map((tech, i) => (
              <span
                key={i}
                className="bg-blue-600/20 text-blue-400 border border-blue-500/30 px-4 py-2 rounded-full text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* LIVE DEMO */}

      {project.demo && project.demo !== "#" && (
        <div className="flex flex-wrap gap-4">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 px-7 py-3 rounded-lg hover:bg-blue-500 transition font-semibold"
          >
            View Live Project ↗
          </a>
        </div>
      )}

    </motion.section>
  )
}

export default ProjectPage