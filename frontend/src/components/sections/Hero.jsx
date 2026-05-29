import { motion } from "framer-motion"

function Hero() {

  return (

    <section className="relative overflow-hidden py-40 px-6 text-center">

      {/* GRADIENT BACKGROUND */}

      <div className="absolute inset-0 -z-10">

        <div className="absolute w-[500px] h-[500px] bg-blue-600 rounded-full blur-3xl opacity-30 top-0 left-1/4"></div>

        <div className="absolute w-[500px] h-[500px] bg-purple-600 rounded-full blur-3xl opacity-30 bottom-0 right-1/4"></div>

      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >

        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Hi, I'm Bridget Adeyeye
        </h1>

        <p className="text-gray-400 text-lg mb-8">
          Full-Stack Web Developer building modern web applications with
          React, Node.js, Express, MongoDB, and REST APIs.
        </p>

        {/* BUTTONS */}

        <div className="flex flex-wrap justify-center gap-4">

          <a
            href="#projects"
            className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-500 transition"
          >
            View Projects
          </a>

          <a
            href="/cv/Bridget-Adeyeye-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition"
          >
            View CV
          </a>

          <a
            href="/cv/Bridget-Adeyeye-CV.pdf"
            download
            className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-500 transition"
          >
            Download CV
          </a>

        </div>

      </motion.div>

    </section>

  )

}

export default Hero