import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { useState } from "react"
import { ExternalLink } from "lucide-react"

function Projects({ projects = [] }) {
  const [filter, setFilter] = useState("All")

  const filters = [
    "All",
    ...new Set(projects.flatMap(project => project.tech || []))
  ]

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter(project =>
          project.tech?.includes(filter)
        )

  return (
    <section
      id="projects"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My Projects
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          A selection of applications and digital products
          I've independently designed and developed.
        </p>

        {/* Technology Filters */}
        {projects.length > 0 && (
          <div className="flex justify-center flex-wrap gap-3 mb-12">
            {filters.map(type => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-lg border transition ${
                  filter === type
                    ? "bg-blue-600 text-white border-blue-600"
                    : "border-gray-700 text-gray-300 hover:border-blue-500"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        )}

        {/* Project Cards */}
        {filteredProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, index) => {
              const projectId = project._id || project.id

              return (
                <motion.div
                  key={projectId || `${project.title}-${index}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08
                  }}
                  whileHover={{ y: -6 }}
                  className="group overflow-hidden rounded-xl border border-gray-800 bg-gray-900 hover:border-blue-500 transition"
                >
                  <Link to={`/project/${projectId}`}>
                    {/* Project Image */}
                    <div className="relative overflow-hidden h-56">
                      {project.images?.[0] ? (
                        <img
                          src={project.images[0]}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-500">
                          Project Preview
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    </div>

                    {/* Project Details */}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-400 transition">
                        {project.title}
                      </h3>

                      <p className="text-gray-400 text-sm leading-relaxed mb-5 line-clamp-3">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech?.map((tech, i) => (
                          <span
                            key={`${tech}-${i}`}
                            className="text-xs bg-blue-600/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <span className="flex items-center gap-2 text-blue-400 font-medium text-sm">
                        View Project
                        <ExternalLink size={16} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-900 border border-gray-800 rounded-xl">
            <p className="text-gray-400">
              No projects are available in this category yet.
            </p>
          </div>
        )}
      </motion.div>
    </section>
  )
}

export default Projects