import { motion } from "framer-motion"

function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        <h2 className="text-3xl font-bold mb-8 text-center">
          About Me
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed text-center mb-6">
          Hi, I'm Bridget Adeyeye, a Full-Stack Web Developer
          passionate about building practical and user-friendly
          web and mobile applications.
        </p>

        <p className="text-gray-400 text-lg leading-relaxed text-center mb-6">
          I work with React, JavaScript, Node.js, Express.js
          and MongoDB to develop complete applications, from
          responsive user interfaces to backend services,
          database management and API integration.
        </p>

        <p className="text-gray-400 text-lg leading-relaxed text-center mb-12">
          I have independently developed several applications,
          including MarketNest, a multi-vendor marketplace,
          GB Gym, a gym management application, and My Diary,
          a personal diary application. Both GB Gym and My Diary
          are published on the Apple App Store.
        </p>

        {/* STATS */}

        <div className="grid md:grid-cols-3 gap-8 text-center">

          <div className="p-6 border border-gray-800 rounded-xl">

            <h3 className="text-4xl font-bold text-blue-400">
              10+
            </h3>

            <p className="text-gray-400 mt-2">
              Projects Developed
            </p>

          </div>

          <div className="p-6 border border-gray-800 rounded-xl">

            <h3 className="text-4xl font-bold text-blue-400">
              2
            </h3>

            <p className="text-gray-400 mt-2">
              Published iOS Apps
            </p>

          </div>

          <div className="p-6 border border-gray-800 rounded-xl">

            <h3 className="text-4xl font-bold text-blue-400">
              MERN
            </h3>

            <p className="text-gray-400 mt-2">
              Full-Stack Development
            </p>

          </div>

        </div>

      </motion.div>

    </section>
  )
}

export default About