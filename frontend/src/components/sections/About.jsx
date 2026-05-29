import { motion } from "framer-motion"

function About() {

  return (

    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        <h2 className="text-3xl font-bold mb-8 text-center">
          About Me
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed text-center mb-12">
          I'm Bridget Adeyeye, a full-stack web developer passionate about
          building modern web applications using React, Node.js and APIs.
          I enjoy creating fast, responsive and user-friendly digital products.
          My focus is building scalable web applications that combine
          beautiful UI with strong backend architecture.
        </p>

        {/* STATS */}

        <div className="grid md:grid-cols-3 gap-8 text-center">

          <div className="p-6 border border-gray-800 rounded-xl">
            <h3 className="text-4xl font-bold text-blue-400">
              10+
            </h3>
            <p className="text-gray-400 mt-2">
              Projects Built
            </p>
          </div>

          <div className="p-6 border border-gray-800 rounded-xl">
            <h3 className="text-4xl font-bold text-blue-400">
              2+
            </h3>
            <p className="text-gray-400 mt-2">
              Years Coding
            </p>
          </div>

          <div className="p-6 border border-gray-800 rounded-xl">
            <h3 className="text-4xl font-bold text-blue-400">
              5+
            </h3>
            <p className="text-gray-400 mt-2">
              Technologies
            </p>
          </div>

        </div>

      </motion.div>

    </section>

  )

}

export default About