import { motion } from "framer-motion"

const services = [

  {
    title: "Full-Stack Web Applications",
    description:
      "Building complete web applications using React, Node.js, Express and MongoDB."
  },

  {
    title: "Frontend Development",
    description:
      "Creating responsive and modern user interfaces using React, Tailwind CSS and JavaScript."
  },

  {
    title: "REST API Development",
    description:
      "Designing secure and scalable REST APIs with Node.js and Express."
  },

  {
    title: "Database Design",
    description:
      "Building and managing databases with MongoDB and designing efficient data structures."
  },

  {
    title: "API Integration",
    description:
      "Connecting applications to third-party APIs such as payment systems, movie APIs and more."
  },

  {
    title: "Performance Optimization",
    description:
      "Improving application speed, responsiveness and user experience."
  }

]

function Services() {

  return (

    <section id="services" className="py-24 px-6 max-w-6xl mx-auto">

      <h2 className="text-3xl font-bold text-center mb-12">
        What I Can Build
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {services.map((service,index)=>(

          <motion.div
            key={index}
            initial={{ opacity:0, y:40 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }}
            transition={{ duration:0.5, delay:index*0.1 }}
            className="p-6 border border-gray-800 rounded-xl hover:border-blue-500 transition"
          >

            <h3 className="text-xl font-semibold mb-4">
              {service.title}
            </h3>

            <p className="text-gray-400">
              {service.description}
            </p>

          </motion.div>

        ))}

      </div>

    </section>

  )

}

export default Services