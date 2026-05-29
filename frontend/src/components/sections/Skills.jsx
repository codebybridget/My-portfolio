import { motion } from "framer-motion"

const skills = [

  { name: "React", level: 85 },
  { name: "JavaScript", level: 90 },
  { name: "Tailwind CSS", level: 85 },
  { name: "API Integration", level: 80 },
  { name: "Responsive Design", level: 90 },
  { name: "Node.js", level: 70 },
  { name: "Node.js", level: 75 },
  { name: "Express.js", level: 75 },
  { name: "MongoDB", level: 70 },
  { name: "REST APIs", level: 85 },
  { name: "Git & GitHub", level: 85 },

]

function Skills() {

  return (

    <section id="skills" className="py-24 px-6 max-w-4xl mx-auto">

      <h2 className="text-3xl font-bold mb-10 text-center">
        Skills
      </h2>

      <div className="space-y-6">

        {skills.map((skill,index)=>(

          <div key={index}>

            <div className="flex justify-between mb-2">

              <span>{skill.name}</span>

              <span>{skill.level}%</span>

            </div>

            <div className="bg-gray-800 rounded-full h-3">

              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="bg-blue-500 h-3 rounded-full"
              />

            </div>

          </div>

        ))}

      </div>

    </section>

  )

}

export default Skills