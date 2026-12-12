import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import { API_URL } from "../../services/api"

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

                {project.store && (
                  <p className="text-green-400 text-sm mb-3">
                    {project.store}
                  </p>
                )}

                <p className="text-gray-400 mb-6">
                  {project.description}
                </p>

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

                <div className="flex flex-wrap gap-4">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-500 transition"
                    >
                      Live Demo
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="border border-gray-600 px-4 py-2 rounded-lg hover:border-blue-500 transition"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

export default FeaturedProject