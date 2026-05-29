import { GitHubCalendar } from "react-github-calendar"

function GithubHeatmap() {

  return (

    <section className="py-24 px-6 max-w-5xl mx-auto text-center">

      <h2 className="text-3xl font-bold mb-10">
        GitHub Contributions
      </h2>

      <div className="flex justify-center">

        <GitHubCalendar
          username="codebybridget"
          colorScheme="dark"
        />

      </div>

    </section>

  )

}

export default GithubHeatmap