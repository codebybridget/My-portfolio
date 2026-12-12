import { motion } from "framer-motion"
import { useEffect, useState } from "react"

import { API_URL } from "../services/api"

import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Services from "../components/sections/Services"
import Skills from "../components/sections/Skills"
import Timeline from "../components/sections/Timeline"
import FeaturedProject from "../components/sections/FeaturedProject"
import Projects from "../components/sections/Projects"
import ProjectAnalytics from "../components/sections/ProjectAnalytics"
import GithubRepos from "../components/sections/GithubRepos"
import GithubHeatmap from "../components/sections/GithubHeatmap"
import Contact from "../components/sections/Contact"

function Home({ repos = [] }) {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(`${API_URL}/api/projects`)

        if (!response.ok) {
          throw new Error("Unable to load projects")
        }

        const data = await response.json()

        setProjects(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error("Project loading error:", error)
      }
    }

    fetchProjects()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Hero />

      <About />

      <Services />

      <Skills />

      <Timeline />

      <FeaturedProject />

      <Projects projects={projects} />

      <ProjectAnalytics projects={projects} />

      <GithubRepos repos={repos} />

      <GithubHeatmap />

      <Contact />
    </motion.div>
  )
}

export default Home