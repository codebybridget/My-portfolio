import { useState, useEffect } from "react"

function Admin() {

  const [projects, setProjects] = useState([])
  const [status, setStatus] = useState("")
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    title: "",
    description: "",
    image: "",
    tech: "",
    github: "",
    demo: "",
    category: "",
    frontend: "",
    backend: "",
    database: "",
    auth: "",
    architecture: ""
  })

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {

    const res = await fetch(
      "http://localhost:5000/api/admin/projects"
    )

    const data = await res.json()

    if (Array.isArray(data)) {
      setProjects(data)
    }

  }

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    })

  }

  const resetForm = () => {

    setForm({
      title: "",
      description: "",
      image: "",
      tech: "",
      github: "",
      demo: "",
      category: "",
      frontend: "",
      backend: "",
      database: "",
      auth: "",
      architecture: ""
    })

    setEditingId(null)

  }

  const addProject = async () => {

    if (!form.title || !form.description) {

      setStatus("Please add project title and description.")

      return

    }

    const projectData = {

      title: form.title,

      description: form.description,

      images: [form.image],

      tech: form.tech.split(",").map(item => item.trim()),

      github: form.github,

      demo: form.demo,

      category: form.category,

      stack: {
        frontend: form.frontend,
        backend: form.backend,
        database: form.database,
        auth: form.auth,
        architecture: form.architecture
      }

    }

    try {

      /* EDIT PROJECT */

      if (editingId) {

        const res = await fetch(
          `http://localhost:5000/api/admin/projects/${editingId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(projectData)
          }
        )

        const data = await res.json()

        if (data.project) {

          setProjects(
            projects.map(project =>
              project._id === editingId
                ? data.project
                : project
            )
          )

          setStatus("Project updated successfully.")

        }

      }

      /* ADD PROJECT */

      else {

        const res = await fetch(
          "http://localhost:5000/api/admin/projects",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(projectData)
          }
        )

        const data = await res.json()

        if (data.project) {

          setProjects([data.project, ...projects])

          setStatus("Project added successfully.")

        }

      }

      resetForm()

    } catch (error) {

      console.error(error)

      setStatus("Something went wrong.")

    }

  }

  const editProject = (project) => {

    setEditingId(project._id)

    setForm({

      title: project.title || "",

      description: project.description || "",

      image: project.images?.[0] || "",

      tech: project.tech?.join(", ") || "",

      github: project.github || "",

      demo: project.demo || "",

      category: project.category || "",

      frontend: project.stack?.frontend || "",

      backend: project.stack?.backend || "",

      database: project.stack?.database || "",

      auth: project.stack?.auth || "",

      architecture: project.stack?.architecture || ""

    })

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })

  }

  const deleteProject = async (id) => {

    await fetch(
      `http://localhost:5000/api/admin/projects/${id}`,
      {
        method: "DELETE"
      }
    )

    setProjects(
      projects.filter(project => project._id !== id)
    )

    setStatus("Project deleted successfully.")

  }

  return (

    <div className="max-w-6xl mx-auto py-24 px-6">

      <h1 className="text-4xl font-bold mb-3">
        Admin Dashboard
      </h1>

      <p className="text-gray-400 mb-10">
        Add, edit, and manage portfolio projects.
      </p>

      {/* FORM */}

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-12">

        <h2 className="text-2xl font-semibold mb-6">

          {editingId
            ? "Edit Project"
            : "Add New Project"}

        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Project Title"
            className="p-3 rounded-lg bg-black border border-gray-700"
          />

          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="/images/project.png"
            className="p-3 rounded-lg bg-black border border-gray-700"
          />

          <input
            name="github"
            value={form.github}
            onChange={handleChange}
            placeholder="GitHub Link"
            className="p-3 rounded-lg bg-black border border-gray-700"
          />

          <input
            name="demo"
            value={form.demo}
            onChange={handleChange}
            placeholder="Live Demo Link"
            className="p-3 rounded-lg bg-black border border-gray-700"
          />

          <input
            name="tech"
            value={form.tech}
            onChange={handleChange}
            placeholder="React, Node.js, MongoDB"
            className="p-3 rounded-lg bg-black border border-gray-700"
          />

          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Fullstack / Frontend"
            className="p-3 rounded-lg bg-black border border-gray-700"
          />

          <input
            name="frontend"
            value={form.frontend}
            onChange={handleChange}
            placeholder="Frontend"
            className="p-3 rounded-lg bg-black border border-gray-700"
          />

          <input
            name="backend"
            value={form.backend}
            onChange={handleChange}
            placeholder="Backend"
            className="p-3 rounded-lg bg-black border border-gray-700"
          />

          <input
            name="database"
            value={form.database}
            onChange={handleChange}
            placeholder="Database"
            className="p-3 rounded-lg bg-black border border-gray-700"
          />

          <input
            name="auth"
            value={form.auth}
            onChange={handleChange}
            placeholder="Authentication"
            className="p-3 rounded-lg bg-black border border-gray-700"
          />

          <input
            name="architecture"
            value={form.architecture}
            onChange={handleChange}
            placeholder="Architecture"
            className="p-3 rounded-lg bg-black border border-gray-700 md:col-span-2"
          />

        </div>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Project Description"
          rows="5"
          className="w-full mt-4 p-3 rounded-lg bg-black border border-gray-700"
        />

        <div className="flex gap-4 mt-6">

          <button
            onClick={addProject}
            className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-500 transition"
          >
            {editingId
              ? "Update Project"
              : "Add Project"}
          </button>

          {editingId && (

            <button
              onClick={resetForm}
              className="bg-gray-700 px-6 py-3 rounded-lg hover:bg-gray-600 transition"
            >
              Cancel
            </button>

          )}

        </div>

        {status && (

          <p className="text-green-400 mt-4">
            {status}
          </p>

        )}

      </div>

      {/* PROJECTS */}

      <div className="grid md:grid-cols-2 gap-6">

        {projects.map(project => (

          <div
            key={project._id}
            className="border border-gray-800 rounded-2xl overflow-hidden bg-gray-900"
          >

            <img
              src={project.images?.[0]}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-5">

              <h3 className="text-xl font-semibold mb-2">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">

                {project.tech?.map((tech, i) => (

                  <span
                    key={i}
                    className="text-xs bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>

                ))}

              </div>

              <div className="flex gap-4">

                <button
                  onClick={() => editProject(project)}
                  className="bg-yellow-500 hover:bg-yellow-400 px-4 py-2 rounded-lg text-black"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteProject(project._id)}
                  className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  )

}

export default Admin