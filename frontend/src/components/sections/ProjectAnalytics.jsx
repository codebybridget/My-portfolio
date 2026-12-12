import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts"

import { motion } from "framer-motion"

function ProjectAnalytics({ projects = [] }) {
  const fullstackCount = projects.filter(
    p => p.tech?.includes("Fullstack")
  ).length

  const frontendCount = projects.filter(
    p => p.tech?.includes("Frontend")
  ).length

  const apiCount = projects.filter(
    p => p.tech?.includes("API")
  ).length

  const data = [
    { name: "Full-Stack", value: fullstackCount },
    { name: "Frontend", value: frontendCount },
    { name: "API Development", value: apiCount }
  ].filter(item => item.value > 0)

  const totalProjects = projects.length

  const chartColors = [
    "#3b82f6",
    "#10b981",
    "#f59e0b"
  ]

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Project Analytics
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          An overview of the development categories represented
          in my projects.
        </p>

        {/* Project Count */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
            <h3 className="text-3xl font-bold text-blue-400">
              {totalProjects}
            </h3>

            <p className="text-gray-400 mt-2">
              Total Projects
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
            <h3 className="text-3xl font-bold text-green-400">
              {fullstackCount}
            </h3>

            <p className="text-gray-400 mt-2">
              Full-Stack Projects
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
            <h3 className="text-3xl font-bold text-yellow-400">
              {frontendCount}
            </h3>

            <p className="text-gray-400 mt-2">
              Frontend Projects
            </p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-10">
          <h3 className="text-xl font-semibold text-center mb-8">
            Development Categories
          </h3>

          {data.length === 0 ? (
            <div className="py-16 text-center text-gray-400">
              Project analytics will appear here when project
              data is available.
            </div>
          ) : (
            <div
              className="w-full h-[350px] min-w-0 min-h-[350px]"
            >
              <ResponsiveContainer
                width="100%"
                height="100%"
                minWidth={0}
                minHeight={300}
              >
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={120}
                    innerRadius={65}
                    paddingAngle={4}
                    label
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={chartColors[index % chartColors.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111827",
                      border: "1px solid #374151",
                      borderRadius: "10px",
                      color: "#fff"
                    }}
                  />

                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  )
}

export default ProjectAnalytics