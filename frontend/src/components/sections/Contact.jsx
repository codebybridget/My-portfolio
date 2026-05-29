import { useState } from "react"

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  })

  const [status, setStatus] = useState("")

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      })

      const data = await res.json()

      if (data.success) {

        setStatus("Message sent successfully!")

        setForm({
          name: "",
          email: "",
          message: ""
        })

      }

    } catch (error) {

      console.error(error)

      setStatus("Something went wrong. Please try again.")

    }

  }

  return (

    <section
      id="contact"
      className="py-24 px-6 text-center max-w-3xl mx-auto"
    >

      <h2 className="text-3xl font-bold mb-6">
        Contact Me
      </h2>

      <p className="text-gray-400 mb-10">
        If you'd like to work together or have a project in mind,
        feel free to send a message.
      </p>

      {/* CONTACT FORM */}

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 mb-12"
      >

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
          className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
          rows="5"
          className="p-3 rounded-lg bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-500 transition"
        >
          Send Message
        </button>

      </form>

      {/* STATUS */}

      {status && (
        <p className="text-green-400 mb-10">
          {status}
        </p>
      )}

      {/* DIRECT CONTACT LINKS */}

      <div className="flex flex-col gap-4 text-lg">

                <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=adeyeyebridget9@gmail.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-400 transition"
        >
          📧 Email: adeyeyebridget9@gmail.com
        </a>

        <a
          href="tel:+2348102481650"
          className="hover:text-blue-400 transition"
        >
          📞 Phone: +2348102481650
        </a>

        <a
          href="https://wa.me/2348102481650"
          target="_blank"
          rel="noreferrer"
          className="hover:text-green-400 transition"
        >
          💬 WhatsApp Chat
        </a>

        <a
          href="https://linkedin.com/in/bridget-adeyeye"
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-400 transition"
        >
          🔗 LinkedIn Profile
        </a>

        <a
          href="https://github.com/codebybridget"
          target="_blank"
          rel="noreferrer"
          className="hover:text-gray-300 transition"
        >
          💻 GitHub Profile
        </a>

      </div>

    </section>

  )

}

export default Contact