import { motion } from "framer-motion"

const timeline = [

  {
    year: "2024",
    title: "Started Web Development",
    description: "Learned HTML, CSS and JavaScript fundamentals."
  },

  {
    year: "2025",
    title: "Frontend Development",
    description: "Built multiple projects using React and modern UI frameworks."
  },

  {
    year: "2025",
    title: "Full Stack Development",
    description: "Developed APIs and backend services using Node.js and Express."
  },

  {
    year: "2026",
    title: "Full-Stack Portfolio",
    description: "Built a complete full-stack developer portfolio with React, Node and MongoDB."
  }

]

function Timeline() {

  return (

    <section className="py-24 px-6 max-w-4xl mx-auto">

      <h2 className="text-3xl font-bold mb-12 text-center">
        Experience
      </h2>

      <div className="space-y-10">

        {timeline.map((item,index)=>(

          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-l-2 border-blue-500 pl-6"
          >

            <h3 className="text-blue-400 font-semibold">
              {item.year}
            </h3>

            <h4 className="text-xl font-semibold">
              {item.title}
            </h4>

            <p className="text-gray-400">
              {item.description}
            </p>

          </motion.div>

        ))}

      </div>

    </section>

  )

}

export default Timeline