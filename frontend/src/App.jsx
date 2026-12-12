import { useState, useEffect } from "react"
import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"

import { API_URL } from "./services/api"

import ScrollProgress from "./components/layout/ScrollProgress"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import ProtectedRoute from "./components/ProtectedRoute"
import Home from "./pages/Home"
import ProjectPage from "./pages/ProjectPage"
import Admin from "./pages/Admin"
import Login from "./pages/Login"

function App() {
  const [darkMode] = useState(true)
  const [repos, setRepos] = useState([])

  const location = useLocation()

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch(`${API_URL}/api/github`)

        if (!res.ok) {
          throw new Error("Failed to fetch GitHub repositories")
        }

        const data = await res.json()
        setRepos(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error("Error fetching repositories:", error)
      }
    }

    fetchRepos()
  }, [])

  return (
    <div
      className={
        darkMode
          ? "bg-gray-950 text-white min-h-screen"
          : "bg-white text-black min-h-screen"
      }
    >
      <ScrollProgress />

      <Navbar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={<Home repos={repos} />}
          />

          <Route
            path="/project/:id"
            element={<ProjectPage />}
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />

          <Route
            path="/login"
            element={<Login />}
          />
        </Routes>
      </AnimatePresence>

      <Footer />
    </div>
  )
}

export default App