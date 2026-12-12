import { motion } from "framer-motion"

const skillCategories = [
  {
    title: "Frontend Development",
    icon: "💻",
    skills: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Design"
    ]
  },

  {
    title: "Backend Development",
    icon: "⚙️",
    skills: [
      "Node.js",
      "Express.js",
      "REST API Development",
      "JWT Authentication",
      "CRUD Operations",
      "API Integration"
    ]
  },

  {
    title: "Database Management",
    icon: "🗄️",
    skills: [
      "MongoDB",
      "Mongoose",
      "Database Design",
      "Data Management"
    ]
  },

  {
    title: "Mobile App Development",
    icon: "📱",
    skills: [
      "React",
      "Capacitor",
      "iOS App Development",
      "App Deployment"
    ]
  },

  {
    title: "Tools & Deployment",
    icon: "🛠️",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Render",
      "Cloudinary"
    ]
  }
]

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 max-w-6xl mx-auto"
    >

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        <h2 className="text-3xl font-bold text-center mb-4">
          Technical Skills
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          Technologies and tools I use to design, develop
          and deploy web and mobile applications.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillCategories.map((category, index) => (

            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1
              }}
              className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition duration-300"
            >

              <div className="flex items-center gap-3 mb-6">

                <span className="text-2xl">
                  {category.icon}
                </span>

                <h3 className="text-lg font-semibold">
                  {category.title}
                </h3>

              </div>

              <div className="flex flex-wrap gap-2">

                {category.skills.map((skill) => (

                  <span
                    key={skill}
                    className="text-sm bg-blue-600/10 text-blue-300 border border-blue-500/20 px-3 py-2 rounded-lg hover:bg-blue-600/20 transition"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </motion.div>

    </section>
  )
}

export default Skills