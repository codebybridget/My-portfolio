import { useState } from "react"
import { motion } from "framer-motion"

function GithubRepos({ repos }) {

  const [search, setSearch] = useState("")

  const filteredRepos = repos.filter(repo =>
    repo.name.toLowerCase().includes(search.toLowerCase())
  )

  return (

    <motion.section
      id="github"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="py-24 px-6"
    >

      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold mb-8">
          GitHub Projects
        </h2>

        {/* SEARCH */}

        <input
          type="text"
          placeholder="Search repositories..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          className="w-full md:w-1/2 p-3 mb-10 rounded border border-gray-700 bg-transparent focus:outline-none"
        />

        {/* LOADING SKELETON */}

        {repos.length === 0 && (

          <div className="grid md:grid-cols-2 gap-6">

            {[1,2,3,4].map((item)=>(
              <div
                key={item}
                className="border border-gray-800 p-6 rounded-lg animate-pulse"
              >
                <div className="h-6 bg-gray-700 mb-4 rounded"></div>
                <div className="h-4 bg-gray-700 mb-2 rounded"></div>
                <div className="h-4 bg-gray-700 w-1/2 rounded"></div>
              </div>
            ))}

          </div>

        )}

        {/* REPOSITORIES */}

        {repos.length > 0 && (

          <div className="grid md:grid-cols-2 gap-6">

            {filteredRepos.map(repo => (

              <motion.div
                key={repo.id}
                whileHover={{ scale: 1.03 }}
                className="border border-gray-800 p-6 rounded-lg transition"
              >

                <h3 className="text-xl font-semibold mb-2">
                  {repo.name}
                </h3>

                <p className="text-gray-400 mb-4">
                  {repo.description || "No description provided."}
                </p>

                <div className="flex items-center gap-4 text-sm">

                  {repo.language && (
                    <span className="text-green-400">
                      {repo.language}
                    </span>
                  )}

                  <span>
                    ⭐ {repo.stargazers_count}
                  </span>

                  <span>
                    🍴 {repo.forks_count}
                  </span>

                </div>

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 block mt-4"
                >
                  View Repository →
                </a>

              </motion.div>

            ))}

          </div>

        )}

      </div>

    </motion.section>

  )

}

export default GithubRepos