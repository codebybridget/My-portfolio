import { motion } from "framer-motion"
import { useEffect, useState } from "react"

import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Services from "../components/sections/Services"
import Skills from "../components/sections/Skills"
import Timeline from "../components/sections/Timeline"
import ProjectAnalytics from "../components/sections/ProjectAnalytics"
import GithubRepos from "../components/sections/GithubRepos"
import GithubHeatmap from "../components/sections/GithubHeatmap"
import Contact from "../components/sections/Contact"
import FeaturedProject from "../components/sections/FeaturedProject"

function Home({ repos }) {

  const [projects, setProjects] = useState([])

  useEffect(() => {

    fetch("https://my-portfolio-backend-h963.onrender.com/api/projects")
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(error => console.error(error))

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

      <ProjectAnalytics projects={projects} />

      <GithubRepos repos={repos} />

      <GithubHeatmap />

      <Contact />

    </motion.div>

  )

}

export default Home