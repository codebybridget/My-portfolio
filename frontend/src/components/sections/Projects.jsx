import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { useState } from "react"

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
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center">
        Projects
      </h2>

      <div className="flex justify-center flex-wrap gap-4 mb-12">
        {filters.map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-lg border transition ${
              filter === type
                ? "bg-blue-600 text-white"
                : "border-gray-700 hover:border-gray-500"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredProjects.map(project => (
          <Link to={`/project/${project.id}`} key={project.id}>
            <motion.div
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-xl border border-gray-800 min-h-[420px]"
            >
              <img
                src={project.images?.[0]}
                alt={project.title}
                className="w-full h-[420px] object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/75"></div>

              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-2xl font-semibold mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech?.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-blue-600/30 text-blue-200 border border-blue-500/40 px-2 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <span className="text-blue-400 text-sm font-medium">
                  View Project →
                </span>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Projects