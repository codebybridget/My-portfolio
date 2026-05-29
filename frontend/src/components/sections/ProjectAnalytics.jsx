import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts"

function ProjectAnalytics({ projects = [] }) {
  const fullstackCount = projects.filter(p => p.tech?.includes("Fullstack")).length
  const frontendCount = projects.filter(p => p.tech?.includes("Frontend")).length
  const apiCount = projects.filter(p => p.tech?.includes("API")).length

  const data = [
    { name: "Fullstack", value: fullstackCount },
    { name: "Frontend", value: frontendCount },
    { name: "API", value: apiCount }
  ].filter(item => item.value > 0)

  if (data.length === 0) {
    return (
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center">
          Project Analytics
        </h2>

        <div className="border border-gray-800 rounded-2xl p-10 text-center text-gray-400">
          No project data yet. Add projects from the admin dashboard.
        </div>
      </section>
    )
  }

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b"]

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-12 text-center">
        Project Analytics
      </h2>

      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" outerRadius={140} label>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default ProjectAnalytics