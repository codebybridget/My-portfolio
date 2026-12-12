import { motion } from "framer-motion"

const timeline = [
  {
    year: "2024",
    title: "Started Learning Web Development",
    description:
      "Began learning web development, building a foundation in HTML, CSS, and JavaScript through online courses and practical exercises."
  },
  {
    year: "2025",
    title: "Frontend Development",
    description:
      "Expanded my skills in React, JavaScript, Tailwind CSS, and responsive design while building interactive web applications."
  },
  {
    year: "2025",
    title: "Full-Stack Development",
    description:
      "Moved into backend development with Node.js, Express.js, and MongoDB, building APIs, authentication systems, and database-driven applications."
  },
  {
    year: "2026",
    title: "Building and Publishing Applications",
    description:
      "Continued developing independent web and mobile applications, including GB Gym and My Diary, which are published on the Apple App Store."
  }
]

function Timeline() {
  return (
    <section
      id="journey"
      className="py-24 px-6 max-w-4xl mx-auto"
    >
      <h2 className="text-3xl font-bold mb-4 text-center">
        My Development Journey
      </h2>

      <p className="text-gray-400 text-center mb-12">
        My journey from learning the fundamentals to building
        full-stack web and mobile applications.
      </p>

      <div className="space-y-10">
        {timeline.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-l-2 border-blue-500 pl-6 relative"
          >
            <span className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-blue-500" />

            <h3 className="text-blue-400 font-semibold mb-2">
              {item.year}
            </h3>

            <h4 className="text-xl font-semibold mb-2">
              {item.title}
            </h4>

            <p className="text-gray-400 leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Timeline