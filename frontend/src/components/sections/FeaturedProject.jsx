import { motion } from "framer-motion"

const featuredProjects = [
  {
    title: "Naija Bite",
    description:
      "A full-stack restaurant web application for exploring Nigerian meals and menus. Users can browse food items while the backend API manages menu data and application logic.",
    image: "/images/dashboard.png",
    github: "https://github.com/codebybridget/NAIJA-BITE-1",
    demo: "https://naija-bite-1frontend.onrender.com",
    stack: {
      frontend: "React + CSS",
      backend: "Node.js + Express",
      database: "MongoDB",
      auth: "JWT",
      architecture: "MERN Stack"
    },
    tech: ["React", "Node.js", "Express", "MongoDB", "CSS"]
  },

  {
    title: "Resin Art Store",
    description:
      "A full-stack web application for showcasing and managing resin art products. Built with a responsive React frontend connected to a backend API for managing product data.",
    image: "/images/analytics.png",
    github: "https://github.com/codebybridget/resin-art-store",
    demo: "https://www.ladybresinartgallery.com",
    stack: {
      frontend: "React + CSS",
      backend: "Node.js + Express",
      database: "MongoDB",
      auth: "JWT",
      architecture: "MERN Stack"
    },
    tech: ["React", "Node.js", "Express", "MongoDB", "CSS"]
  },

  {
    title: "QuickStay Hotel Booking App",
    description:
      "A full-stack hotel booking platform for discovering and reserving hotels across Nigeria. Features hotel search, booking flow, responsive UI, and modern dashboard experience.",
    image: "/images/hotel-booking.png",
    github: "https://github.com/codebybridget/HOTEL-BOOKING-APP",
    demo: "https://hotel-booking-app-frontend-zzl3.onrender.com",
    stack: {
      frontend: "React + Tailwind CSS",
      backend: "Node.js + Express",
      database: "MongoDB",
      auth: "JWT",
      architecture: "MERN Stack"
    },
    tech: ["React", "Tailwind", "Node.js", "Express", "MongoDB", "JWT"]
  },

  {
    title: "Netflix-Style Movie Watchlist",
    description:
      "A full-stack MERN application inspired by Netflix. Users can search movies via TMDB API, add them to a watchlist, and track progress with persistent MongoDB storage.",
    image: "/images/netflix.png",
    github: "https://github.com/codebybridget/movie-watchlist",
    demo: "https://movie-watchlist-frontend-jh8s.onrender.com",
    stack: {
      frontend: "React + Tailwind CSS",
      backend: "Node.js + Express",
      database: "MongoDB",
      auth: "N/A (Coming Soon)",
      architecture: "MERN Stack"
    },
    tech: ["React", "Node.js", "Express", "MongoDB", "TMDB API", "Tailwind"]
  },

  {
    title: "Full-Stack Task Manager",
    description:
      "A full-stack task management application with authentication. Users can register, log in, and manage tasks with protected routes and persistent database storage.",
    image: "/images/todo.png",
    github: "https://github.com/codebybridget/To-do-list",
    demo: "https://to-do-list-frontend-ebxe.onrender.com",
    stack: {
      frontend: "React + CSS",
      backend: "Node.js + Express",
      database: "MongoDB",
      auth: "JWT",
      architecture: "MERN Stack"
    },
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"]
  },

  {
    title: "Quiz App",
    description:
      "An interactive quiz application built with React featuring a countdown timer, score tracking, and dynamic question rendering.",
    image: "/images/quiz.png",
    github: "https://github.com/codebybridget/Quiz-App",
    demo: "https://quiz-app-4luq.onrender.com",
    stack: {
      frontend: "React + CSS",
      backend: "N/A",
      database: "N/A",
      auth: "N/A",
      architecture: "Frontend Application"
    },
    tech: ["React", "JavaScript", "CSS"]
  },

  {
    title: "FLAMES Game",
    description:
      "A fun interactive relationship game built with vanilla JavaScript featuring smooth animations and dynamic user interaction.",
    image: "/images/flames.png",
    github: "https://github.com/codebybridget/flames-game",
    demo: "https://flames-game-ef6d.onrender.com",
    stack: {
      frontend: "HTML + CSS + JavaScript",
      backend: "N/A",
      database: "N/A",
      auth: "N/A",
      architecture: "Frontend Application"
    },
    tech: ["JavaScript", "HTML", "CSS"]
  },

  {
    title: "Weather App",
    description:
      "A weather application that fetches real-time data from an API and displays temperature, humidity, and wind speed with dynamic UI updates.",
    image: "/images/weather.png",
    github: "https://github.com/codebybridget/Weather-App",
    demo: "https://weather-app-thum.onrender.com/",
    stack: {
      frontend: "HTML + CSS + JavaScript",
      backend: "N/A",
      database: "N/A",
      auth: "N/A",
      architecture: "Frontend Application"
    },
    tech: ["JavaScript", "HTML", "CSS", "API"]
  },

  {
    title: "Tic Tac Toe AI",
    description:
      "An interactive Tic Tac Toe game with an AI opponent and multiple difficulty levels. Features score tracking, game state management, and dynamic UI updates.",
    image: "/images/tictactoe.png",
    github: "https://github.com/codebybridget/Tic-Tac-Toe-Game",
    demo: "https://tic-tac-toe-game-mjfr.onrender.com/",
    stack: {
      frontend: "HTML + CSS + JavaScript",
      backend: "N/A",
      database: "N/A",
      auth: "N/A",
      architecture: "Frontend Application"
    },
    tech: ["JavaScript", "HTML", "CSS", "Game Logic"]
  }
]

function FeaturedProject() {
  return (
    <section
      id="projects"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-center mb-12">
        Featured Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-12">
        {featuredProjects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500 transition"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-60 object-cover"
            />

            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-6">
                {project.description}
              </p>

              <div className="bg-gray-900 p-4 rounded-lg mb-6 text-sm space-y-2">
                <p>
                  <span className="text-blue-400 font-semibold">Frontend:</span>{" "}
                  {project.stack.frontend}
                </p>

                <p>
                  <span className="text-blue-400 font-semibold">Backend:</span>{" "}
                  {project.stack.backend}
                </p>

                <p>
                  <span className="text-blue-400 font-semibold">Database:</span>{" "}
                  {project.stack.database}
                </p>

                <p>
                  <span className="text-blue-400 font-semibold">Authentication:</span>{" "}
                  {project.stack.auth}
                </p>

                <p>
                  <span className="text-blue-400 font-semibold">Architecture:</span>{" "}
                  {project.stack.architecture}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="border px-4 py-2 rounded-lg hover:border-white transition"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-500 transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default FeaturedProject