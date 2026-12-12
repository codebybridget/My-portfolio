import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import {
  Apple,
  Play,
  ExternalLink,
  Code2
} from "lucide-react"
import { API_URL } from "../../services/api"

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

function isValidUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === "https:" || url.protocol === "http:"
  } catch {
    return false
  }
}

function FeaturedProject() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(`${API_URL}/api/projects`)

        if (!response.ok) {
          throw new Error("Unable to load projects")
        }

        const data = await response.json()
        setProjects(Array.isArray(data) ? data : [])
      } catch (err) {
        console.error("Featured projects error:", err)
        setError("Unable to load projects. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  const buttonStyle =
    "inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition"

  return (
    <section
      id="featured-projects"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-center mb-12">
        Featured Projects
      </h2>

      {loading && (
        <p className="text-center text-gray-400">
          Loading projects...
        </p>
      )}

      {error && (
        <p className="text-center text-red-400">
          {error}
        </p>
      )}

      {!loading && !error && projects.length === 0 && (
        <p className="text-center text-gray-400">
          No projects available yet.
        </p>
      )}

      <div className="grid md:grid-cols-2 gap-12">
        {projects.map((project, index) => {
          const projectImage =
            project.images?.[0] || project.image || ""

          const stack = project.stack || {}
          const storeLinks = getStoreLinks(project.store)

          const appleStore = isValidUrl(storeLinks.appleStore)
            ? storeLinks.appleStore
            : ""

          const playStore = isValidUrl(storeLinks.playStore)
            ? storeLinks.playStore
            : ""

          const liveLink = isValidUrl(project.demo || "")
            ? project.demo
            : ""

          const githubLink = isValidUrl(project.github || "")
            ? project.github
            : ""

          return (
            <motion.div
              key={project._id || project.id || index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500 transition"
            >
              {projectImage ? (
                <img
                  src={projectImage}
                  alt={project.title}
                  className="w-full h-60 object-cover"
                />
              ) : (
                <div className="w-full h-60 bg-gray-900 flex items-center justify-center">
                  <span className="text-gray-500">
                    No project image
                  </span>
                </div>
              )}

              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-6">
                  {project.description}
                </p>

                {/* TECHNOLOGY STACK */}

                <div className="bg-gray-900 p-4 rounded-lg mb-6 text-sm space-y-2">
                  <p>
                    <span className="text-blue-400 font-semibold">
                      Frontend:
                    </span>{" "}
                    {stack.frontend || "Not specified"}
                  </p>

                  <p>
                    <span className="text-blue-400 font-semibold">
                      Backend:
                    </span>{" "}
                    {stack.backend || "Not specified"}
                  </p>

                  <p>
                    <span className="text-blue-400 font-semibold">
                      Database:
                    </span>{" "}
                    {stack.database || "Not specified"}
                  </p>

                  <p>
                    <span className="text-blue-400 font-semibold">
                      Authentication:
                    </span>{" "}
                    {stack.auth || "Not specified"}
                  </p>

                  <p>
                    <span className="text-blue-400 font-semibold">
                      Architecture:
                    </span>{" "}
                    {stack.architecture || "Not specified"}
                  </p>
                </div>

                {/* TECHNOLOGIES */}

                <div className="flex flex-wrap gap-2 mb-6">
                  {(project.tech || []).map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* PROJECT LINKS */}

                {(liveLink || githubLink || appleStore || playStore) && (
                  <div className="flex flex-wrap items-center gap-2">

                    {liveLink && (
                      <a
                        href={liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${buttonStyle} bg-blue-600 text-white hover:bg-blue-500`}
                      >
                        Live
                        <ExternalLink size={12} />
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
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

export default FeaturedProject
