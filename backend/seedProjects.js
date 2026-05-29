require("dotenv").config()

const mongoose = require("mongoose")

const Project = require("./models/Project")

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err))

const projects = [

  {
    title: "Naija Bite",
    description: "A full-stack restaurant web application for exploring Nigerian meals and menus.",
    images: ["/images/dashboard.png"],
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "CSS",
      "Fullstack"
    ],
    github: "https://github.com/codebybridget/NAIJA-BITE-1",
    demo: "#",
    category: "Fullstack",
    stack: {
      frontend: "React + CSS",
      backend: "Node.js + Express",
      database: "MongoDB",
      auth: "JWT",
      architecture: "MERN Stack"
    }
  },

  {
    title: "Resin Art Store",
    description: "A full-stack web application for showcasing resin art products.",
    images: ["/images/analytics.png"],
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "CSS",
      "Fullstack"
    ],
    github: "https://github.com/codebybridget/resin-art-store",
    demo: "#",
    category: "Fullstack",
    stack: {
      frontend: "React + CSS",
      backend: "Node.js + Express",
      database: "MongoDB",
      auth: "JWT",
      architecture: "MERN Stack"
    }
  },

  {
    title: "QuickStay Hotel Booking App",
    description: "A full-stack hotel booking platform for discovering and reserving hotels across Nigeria.",
    images: ["/images/hotel.png"],
    tech: [
      "React",
      "Tailwind",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Fullstack"
    ],
    github: "https://github.com/codebybridget",
    demo: "#",
    category: "Fullstack",
    stack: {
      frontend: "React + Tailwind",
      backend: "Node.js + Express",
      database: "MongoDB",
      auth: "JWT",
      architecture: "MERN Stack"
    }
  },

  {
    title: "Netflix-Style Movie Watchlist",
    description: "A MERN application inspired by Netflix.",
    images: ["/images/movie.png"],
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "TMDB API",
      "API",
      "Fullstack"
    ],
    github: "https://github.com/codebybridget/movie-watchlist",
    demo: "#",
    category: "Fullstack",
    stack: {
      frontend: "React + Tailwind",
      backend: "Node.js + Express",
      database: "MongoDB",
      auth: "JWT",
      architecture: "MERN Stack"
    }
  },

  {
    title: "Full-Stack Task Manager",
    description: "Task management app with authentication.",
    images: ["/images/taskmanager.png"],
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Fullstack"
    ],
    github: "https://github.com/codebybridget",
    demo: "#",
    category: "Fullstack",
    stack: {
      frontend: "React + CSS",
      backend: "Node.js + Express",
      database: "MongoDB",
      auth: "JWT",
      architecture: "MERN Stack"
    }
  },

  {
    title: "Quiz App",
    description: "Interactive quiz application built with React.",
    images: ["/images/documents.png"],
    tech: [
      "React",
      "JavaScript",
      "CSS"
    ],
    github: "https://github.com/codebybridget/Quiz-App-my-react",
    demo: "#",
    category: "Frontend",
    stack: {
      frontend: "React + CSS",
      backend: "N/A",
      database: "N/A",
      auth: "N/A",
      architecture: "Frontend Application"
    }
  },

  {
    title: "FLAMES Game",
    description: "Interactive relationship game built with JavaScript.",
    images: ["/images/flames.png"],
    tech: [
      "JavaScript",
      "HTML",
      "CSS"
    ],
    github: "https://github.com/codebybridget",
    demo: "#",
    category: "Frontend",
    stack: {
      frontend: "HTML + CSS + JavaScript",
      backend: "N/A",
      database: "N/A",
      auth: "N/A",
      architecture: "Frontend Application"
    }
  },

  {
    title: "Weather App",
    description: "Weather application using real-time API data.",
    images: ["/images/weather.png"],
    tech: [
      "JavaScript",
      "HTML",
      "CSS",
      "API"
    ],
    github: "https://github.com/codebybridget",
    demo: "#",
    category: "Frontend",
    stack: {
      frontend: "HTML + CSS + JavaScript",
      backend: "N/A",
      database: "N/A",
      auth: "N/A",
      architecture: "Frontend Application"
    }
  },

  {
    title: "Portfolio Website",
    description: "Modern portfolio with admin dashboard and analytics.",
    images: ["/images/portfolio.png"],
    tech: [
      "React",
      "Tailwind",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Fullstack"
    ],
    github: "https://github.com/codebybridget",
    demo: "#",
    category: "Fullstack",
    stack: {
      frontend: "React + Tailwind",
      backend: "Node.js + Express",
      database: "MongoDB",
      auth: "JWT",
      architecture: "MERN Stack"
    }
  }

]

async function seedProjects() {

  try {

    await Project.deleteMany()

    await Project.insertMany(projects)

    console.log("Projects seeded successfully")

    process.exit()

  } catch (error) {

    console.log(error)

    process.exit()

  }

}

seedProjects()