import { motion } from "framer-motion"

const services = [
  {
    title: "Full-Stack Web Development",
    description:
      "Building complete web applications with interactive React frontends, Node.js and Express backends, and MongoDB databases."
  },
  {
    title: "Frontend Development",
    description:
      "Creating modern, responsive, and user-friendly interfaces using React, JavaScript, Tailwind CSS, and HTML."
  },
  {
    title: "Backend Development",
    description:
      "Developing server-side applications, authentication systems, database operations, and business logic using Node.js and Express."
  },
  {
    title: "Mobile App Development",
    description:
      "Building and preparing cross-platform mobile applications using React and Capacitor for iOS deployment."
  },
  {
    title: "REST API Development",
    description:
      "Creating and integrating REST APIs to connect frontend applications with backend services and external platforms."
  },
  {
    title: "Database Management",
    description:
      "Designing and managing MongoDB databases, creating data models, and handling application data with Mongoose."
  },
  {
    title: "Third-Party Integration",
    description:
      "Integrating external services such as payment gateways, cloud storage, and other APIs into web applications."
  },
  {
    title: "Responsive Web Design",
    description:
      "Building websites that adapt smoothly to different screen sizes, including desktops, tablets, and mobile devices."
  },
  {
    title: "Application Deployment",
    description:
      "Preparing and deploying web applications using hosting platforms such as Render and managing application releases."
  }
]

function Services() {
  return (
    <section
      id="services"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          What I Can Build
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          From frontend interfaces to complete web and mobile
          applications, I turn ideas into functional digital products.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08
              }}
              whileHover={{ y: -5 }}
              className="p-6 bg-gray-900/60 border border-gray-800 rounded-xl hover:border-blue-500 transition"
            >
              <div className="w-10 h-1 bg-blue-500 rounded-full mb-5" />

              <h3 className="text-xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Services