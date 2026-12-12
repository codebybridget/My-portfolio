import { useEffect, useState } from "react"

function GithubHeatmap() {
  const [contributions, setContributions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        const response = await fetch(
          "https://github-contributions-api.jogruber.de/v4/codebybridget?y=last"
        )

        if (!response.ok) {
          throw new Error("Unable to load contributions")
        }

        const data = await response.json()

        setContributions(data.contributions || [])
      } catch (err) {
        console.error("GitHub contributions error:", err)
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchContributions()
  }, [])

  const getContributionColor = (count) => {
    if (count === 0) return "bg-gray-800"
    if (count < 3) return "bg-green-900"
    if (count < 6) return "bg-green-700"
    if (count < 10) return "bg-green-500"
    return "bg-green-300"
  }

  return (
    <section
      id="github-activity"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          GitHub Contributions
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto">
          A visual overview of my coding activity and contributions
          on GitHub.
        </p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 md:p-8">
        {loading && (
          <p className="text-center text-gray-400">
            Loading GitHub contributions...
          </p>
        )}

        {error && (
          <p className="text-center text-gray-400">
            Unable to load GitHub contributions right now.
          </p>
        )}

        {!loading && !error && (
                    <>
            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {contributions.map((day, index) => (
                <div
                  key={`${day.date}-${index}`}
                  title={`${day.date}: ${day.count} contributions`}
                  className={`w-3 h-3 rounded-sm ${getContributionColor(
                    day.count
                  )}`}
                />
              ))}
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
              <span>Less</span>
              <span className="w-3 h-3 rounded-sm bg-gray-800" />
              <span className="w-3 h-3 rounded-sm bg-green-900" />
              <span className="w-3 h-3 rounded-sm bg-green-700" />
              <span className="w-3 h-3 rounded-sm bg-green-500" />
              <span className="w-3 h-3 rounded-sm bg-green-300" />
              <span>More</span>
            </div>
          </>
        )}
      </div>

      <div className="text-center mt-6">
        <a
          href="https://github.com/codebybridget"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition"
        >
          View my GitHub profile →
        </a>
      </div>
    </section>
  )
}

export default GithubHeatmap