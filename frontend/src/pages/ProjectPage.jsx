
import { useParams, Link } from "react-router-dom"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import {
  ExternalLink,
  Apple,
  Play,
  Code2
} from "lucide-react"

import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"

import { API_URL } from "../services/api"

function getStoreLinks(store) {
  const emptyLinks = {
    playStore: "",
    appleStore: ""
  }

  if (!store) return emptyLinks

  if (typeof store === "object") {
    return {
      playStore: store.playStore || "",
      appleStore: store.appleStore || ""
    }
  }

  try {
    const parsed = JSON.parse(store)

    if (parsed && typeof parsed === "object") {
      return {
        playStore: parsed.playStore || "",
        appleStore: parsed.appleStore || ""
      }
    }
  } catch {
    // Support older records.
  }

  if (typeof store === "string") {
    if (store.includes("apps.apple.com")) {
      return { ...emptyLinks, appleStore: store }
    }

    if (store.includes("play.google.com")) {
      return { ...emptyLinks, playStore: store }
    }
  }

  return emptyLinks
}

function isValidUrl(url) {
  try {
    const parsed = new URL(url)
    return parsed.protocol === "https:" || parsed.protocol === "http:"
  } catch {
    return false
  }
}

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

  const slides = project.images?.map(img => ({
    src: img
  })) || []

  const storeLinks = getStoreLinks(project.store)

  const playStore = isValidUrl(storeLinks.playStore)
    ? storeLinks.playStore
    : ""

  const appleStore = isValidUrl(storeLinks.appleStore)
    ? storeLinks.appleStore
    : ""

  const liveDemo = isValidUrl(project.demo || "")
    ? project.demo
    : ""

  const githubLink = isValidUrl(project.github || "")
    ? project.github
    : ""

  const buttonStyle =
    "inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition"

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

      {/* PROJECT LINKS AT THE BOTTOM */}

      {(liveDemo || githubLink || appleStore || playStore) && (
        <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-gray-800">

          {liveDemo && (
            <a
              href={liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyle} bg-blue-600 text-white hover:bg-blue-500`}
            >
              Live
              <ExternalLink size={13} />
            </a>
          )}

          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyle} border border-gray-600 text-white hover:border-blue-500`}
            >
              <Code2 size={15} />
              GitHub
            </a>
          )}

          {appleStore && (
            <a
              href={appleStore}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyle} bg-white text-black hover:bg-gray-200`}
            >
              <Apple size={15} />
              App Store
              <ExternalLink size={12} />
            </a>
          )}

          {playStore && (
            <a
              href={playStore}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyle} bg-green-600 text-white hover:bg-green-500`}
            >
              <Play size={14} />
              Play Store
              <ExternalLink size={12} />
            </a>
          )}

        </div>
      )}

    </motion.section>
  )
}

export default ProjectPage
