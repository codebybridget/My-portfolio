import { motion } from "framer-motion"

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden py-40 px-6 text-center"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[500px] h-[500px] bg-blue-600 rounded-full blur-3xl opacity-30 top-0 left-1/4" />

        <div className="absolute w-[500px] h-[500px] bg-purple-600 rounded-full blur-3xl opacity-30 bottom-0 right-1/4" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <p className="text-blue-400 font-semibold tracking-widest uppercase mb-5">
          Welcome to My Portfolio
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Hi, I'm{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            Bridget Adeyeye
          </span>
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold mb-6">
          Full-Stack Web Developer
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto mb-10">
          I build modern, responsive web and mobile applications
          using React, JavaScript, Node.js, Express, and MongoDB.
          I enjoy turning ideas into practical digital products
          through independent development and continuous learning.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">

          <a
            href="#projects"
            className="bg-blue-600 px-7 py-3 rounded-xl hover:bg-blue-500 transition font-semibold"
          >
            View Projects
          </a>

          <a
  href="/cv/BRIDGET%20ADEYEYE2.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="border border-white px-7 py-3 rounded-xl hover:bg-white hover:text-black transition font-semibold"
>
  View CV
</a>

<a
  href="/cv/BRIDGET%20ADEYEYE2.pdf"
  download
  className="bg-purple-600 px-7 py-3 rounded-xl hover:bg-purple-500 transition font-semibold"
>
  Download CV
</a>

        </div>
      </motion.div>
    </section>
  )
}

export default Hero