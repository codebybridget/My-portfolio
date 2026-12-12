import { useState } from "react"
import {
  Mail,
  Phone,
  MessageCircle,
  Code2,
  Send
} from "lucide-react"

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://my-portfolio-backend-h963.onrender.com"

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  })

  const [status, setStatus] = useState("")
  const [loading, setLoading] = useState(false)

  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "adeyeyebridget9@gmail.com",
      link: "mailto:adeyeyebridget9@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+2348102481650",
      link: "tel:+2348102481650"
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with me",
      link: "https://wa.me/2348102481650"
    },
    {
      icon: Code2,
      label: "LinkedIn",
      value: "My LinkedIn Profile",
      link: "https://linkedin.com/in/bridget-adeyeye"
    },
    {
      icon: Code2,
      label: "GitHub",
      value: "My GitHub Profile",
      link: "https://github.com/codebybridget"
    }
  ]

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setStatus("")

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message.")
      }

      setStatus("Message sent successfully!")

      setForm({
        name: "",
        email: "",
        message: ""
      })

    } catch (error) {
      console.error("Contact form error:", error)

      setStatus(
        error.message || "Something went wrong. Please try again."
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="contact"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <div>

        {/* Section Heading */}

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Get In Touch
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-14">
          Have a project in mind, a question, or an opportunity
          to collaborate? I'd love to hear from you.
        </p>

        {/* Contact Content */}

        <div className="grid md:grid-cols-2 gap-10 items-start">

          {/* Contact Information */}

          <div>

            <h3 className="text-2xl font-semibold mb-4">
              Let's Connect
            </h3>

            <p className="text-gray-400 leading-relaxed mb-8">
              I'm always open to discussing web development,
              mobile applications, interesting projects, and
              opportunities to create useful digital products.
            </p>

            <div className="space-y-4">

              {contacts.map((contact, index) => {
                const Icon = contact.icon

                return (
                  <a
                    key={index}
                    href={contact.link}
                    target={
                      contact.link.startsWith("https://")
                        ? "_blank"
                        : undefined
                    }
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-900 border border-gray-800 hover:border-blue-500 transition"
                  >

                    <div className="w-12 h-12 rounded-lg bg-blue-600/10 flex items-center justify-center">
                      <Icon
                        size={22}
                        className="text-blue-400"
                      />
                    </div>

                    <div>

                      <p className="text-sm text-gray-400">
                        {contact.label}
                      </p>

                      <p className="font-medium break-all">
                        {contact.value}
                      </p>

                    </div>

                  </a>
                )
              })}

            </div>

          </div>

          {/* Contact Form */}

          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8">

            <h3 className="text-2xl font-semibold mb-6">
              Send Me a Message
            </h3>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >

              <div>

                <label className="block text-sm text-gray-300 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-lg bg-gray-950 border border-gray-700 focus:outline-none focus:border-blue-500 transition"
                />

              </div>

              <div>

                <label className="block text-sm text-gray-300 mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 rounded-lg bg-gray-950 border border-gray-700 focus:outline-none focus:border-blue-500 transition"
                />

              </div>

              <div>

                <label className="block text-sm text-gray-300 mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full p-3 rounded-lg bg-gray-950 border border-gray-700 focus:outline-none focus:border-blue-500 transition resize-none"
                />

              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 px-6 py-3 rounded-lg font-semibold transition"
              >

                <Send size={18} />

                {loading ? "Sending..." : "Send Message"}

              </button>

              {status && (
                <p
                  className={`text-center text-sm ${
                    status.includes("successfully")
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {status}
                </p>
              )}

            </form>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Contact
