import { useState, useEffect, useCallback, useRef } from "react"
import {
  ImagePlus,
  X,
  Edit,
  Trash2,
  LogOut
} from "lucide-react"
import { API_URL } from "../services/api"

function Admin() {
  const fileInputRef = useRef(null)

  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState("")
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    title: "",
    description: "",
    tech: "",
    github: "",
    demo: "",
    playStore: "",
    appleStore: "",
    category: "",
    frontend: "",
    backend: "",
    database: "",
    auth: "",
    architecture: ""
  })

  const [existingImages, setExistingImages] = useState([])
  const [selectedFiles, setSelectedFiles] = useState([])
  const [previews, setPreviews] = useState([])
  const [playStoreEnabled, setPlayStoreEnabled] = useState(false)
  const [appleStoreEnabled, setAppleStoreEnabled] = useState(false)

  const getToken = () => localStorage.getItem("token")

  const headers = () => ({
    Authorization: `Bearer ${getToken()}`
  })

  /* =====================================
     LOAD ALL PROJECTS
  ===================================== */

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true)
      setStatus("")

      const response = await fetch(
        `${API_URL}/api/admin/projects`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Unable to load projects.")
      }

      setProjects(Array.isArray(data) ? data : [])

    } catch (error) {
      console.error("Project loading error:", error)
      setStatus(error.message)

    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

  /* =====================================
     FORM INPUTS
  ===================================== */

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  /* =====================================
     SELECT IMAGES
  ===================================== */

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files || [])

    const allowed = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ]

    const validFiles = files.filter(file =>
      allowed.includes(file.type) &&
      file.size <= 5 * 1024 * 1024
    )

    if (validFiles.length !== files.length) {
      setStatus("Use JPG, PNG or WebP images under 5MB each.")
    }

    const availableSlots =
      8 - existingImages.length - selectedFiles.length

    const accepted = validFiles.slice(
      0,
      Math.max(0, availableSlots)
    )

    setSelectedFiles(prev => [...prev, ...accepted])

    setPreviews(prev => [
      ...prev,
      ...accepted.map(file => URL.createObjectURL(file))
    ])

    if (accepted.length < validFiles.length) {
      setStatus("A project can contain a maximum of 8 images.")
    }

    e.target.value = ""
  }

  /* =====================================
     REMOVE NEW IMAGE
  ===================================== */

  const removeNewImage = (index) => {
    URL.revokeObjectURL(previews[index])

    setSelectedFiles(prev =>
      prev.filter((_, i) => i !== index)
    )

    setPreviews(prev =>
      prev.filter((_, i) => i !== index)
    )
  }

  /* =====================================
     REMOVE EXISTING IMAGE
  ===================================== */

  const removeExistingImage = (index) => {
    setExistingImages(prev =>
      prev.filter((_, i) => i !== index)
    )
  }

  /* =====================================
     RESET FORM
  ===================================== */

  const resetForm = () => {
    previews.forEach(url => URL.revokeObjectURL(url))

    setForm({
      title: "",
      description: "",
      tech: "",
      github: "",
      demo: "",
      playStore: "",
      appleStore: "",
      category: "",
      frontend: "",
      backend: "",
      database: "",
      auth: "",
      architecture: ""
    })

    setExistingImages([])
    setSelectedFiles([])
    setPreviews([])
    setPlayStoreEnabled(false)
    setAppleStoreEnabled(false)
    setEditingId(null)

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  /* =====================================
     ADD OR UPDATE PROJECT
  ===================================== */

  const saveProject = async () => {
    if (!form.title.trim() || !form.description.trim()) {
      setStatus("Please enter a project title and description.")
      return
    }

    if (!editingId && selectedFiles.length === 0) {
      setStatus("Please select at least one project image.")
      return
    }

    if (existingImages.length + selectedFiles.length > 8) {
      setStatus("A project can contain a maximum of 8 images.")
      return
    }

    if (playStoreEnabled && !form.playStore.trim()) {
      setStatus("Please enter the Google Play Store URL or untick Google Play Store.")
      return
    }

    if (appleStoreEnabled && !form.appleStore.trim()) {
      setStatus("Please enter the Apple App Store URL or untick Apple App Store.")
      return
    }

    try {
      setSaving(true)
      setStatus("")

      const formData = new FormData()

      formData.append("title", form.title)
      formData.append("description", form.description)
      formData.append("github", form.github)
      formData.append("demo", form.demo)

      formData.append(
        "store",
        JSON.stringify({
          playStore: playStoreEnabled ? form.playStore.trim() : "",
          appleStore: appleStoreEnabled ? form.appleStore.trim() : ""
        })
      )

      formData.append("category", form.category)

      formData.append(
        "tech",
        JSON.stringify(
          form.tech
            .split(",")
            .map(item => item.trim())
            .filter(Boolean)
        )
      )

      formData.append(
        "stack",
        JSON.stringify({
          frontend: form.frontend,
          backend: form.backend,
          database: form.database,
          auth: form.auth,
          architecture: form.architecture
        })
      )

      formData.append(
        "existingImages",
        JSON.stringify(existingImages)
      )

      selectedFiles.forEach(file => {
        formData.append("images", file)
      })

      const response = await fetch(
        editingId
          ? `${API_URL}/api/admin/projects/${editingId}`
          : `${API_URL}/api/admin/projects`,
        {
          method: editingId ? "PUT" : "POST",
          headers: headers(),
          body: formData
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Unable to save project.")
      }

      if (editingId) {
        setProjects(prev =>
          prev.map(project =>
            project._id === editingId
              ? data.project
              : project
          )
        )

        setStatus("Project updated successfully.")

      } else {
        setProjects(prev => [
          data.project,
          ...prev
        ])

        setStatus("Project published successfully.")
      }

      resetForm()

    } catch (error) {
      console.error("Save project error:", error)
      setStatus(error.message)

    } finally {
      setSaving(false)
    }
  }

  const getStoreLinks = (storeValue) => {
    if (!storeValue) {
      return { playStore: "", appleStore: "" }
    }

    try {
      const parsed = typeof storeValue === "string"
        ? JSON.parse(storeValue)
        : storeValue

      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return {
          playStore: parsed.playStore || "",
          appleStore: parsed.appleStore || ""
        }
      }
    } catch {
      // Older projects may contain one plain store URL.
    }

    return {
      playStore: storeValue,
      appleStore: ""
    }
  }

  /* =====================================
     EDIT PROJECT
  ===================================== */

  const editProject = (project) => {
    resetForm()

    const storeLinks = getStoreLinks(project.store)

    setEditingId(project._id)
    setPlayStoreEnabled(Boolean(storeLinks.playStore))
    setAppleStoreEnabled(Boolean(storeLinks.appleStore))

    setForm({
      title: project.title || "",
      description: project.description || "",
      tech: project.tech?.join(", ") || "",
      github: project.github || "",
      demo: project.demo || "",
      playStore: storeLinks.playStore,
      appleStore: storeLinks.appleStore,
      category: project.category || "",
      frontend: project.stack?.frontend || "",
      backend: project.stack?.backend || "",
      database: project.stack?.database || "",
      auth: project.stack?.auth || "",
      architecture: project.stack?.architecture || ""
    })

    setExistingImages(project.images || [])

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }

  /* =====================================
     DELETE PROJECT
  ===================================== */

  const deleteProject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return
    }

    try {
      const response = await fetch(
        `${API_URL}/api/admin/projects/${id}`,
        {
          method: "DELETE",
          headers: headers()
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete project.")
      }

      setProjects(prev =>
        prev.filter(project => project._id !== id)
      )

      setStatus("Project deleted successfully.")

    } catch (error) {
      console.error("Delete project error:", error)
      setStatus(error.message)
    }
  }

  /* =====================================
     LOGOUT
  ===================================== */

  const logout = () => {
    localStorage.removeItem("token")
    window.location.href = "/login"
  }

  /* =====================================
     ADMIN DASHBOARD
  ===================================== */
    return (
    <div className="min-h-screen bg-gray-950 text-white">

      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* DASHBOARD TITLE */}

        <div className="flex flex-wrap justify-between items-center gap-4 mb-10">

          <div>
            <h1 className="text-3xl font-bold mb-2">
              Portfolio Admin
            </h1>

            <p className="text-gray-400">
              Add, edit and manage all projects displayed on your website.
            </p>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-600 px-5 py-3 rounded-lg hover:bg-red-500 transition"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

        {/* PROJECT FORM */}

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-12">

          <h2 className="text-2xl font-semibold mb-6">
            {editingId ? "Edit Project" : "Add New Project"}
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            {[
              ["title", "Project Title"],
              ["github", "GitHub Link"],
              ["demo", "Live Demo Link"],
              ["tech", "Technologies: React, Node.js, MongoDB"],
              ["category", "Category"],
              ["frontend", "Frontend"],
              ["backend", "Backend"],
              ["database", "Database"],
              ["auth", "Authentication"],
              ["architecture", "Architecture"]
            ].map(([name, placeholder]) => (
              <input
                key={name}
                name={name}
                value={form[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className="p-3 rounded-lg bg-black border border-gray-700 focus:border-blue-500 outline-none"
              />
            ))}

          </div>

          {/* APP STORE AVAILABILITY */}

          <div className="mt-6 rounded-xl border border-gray-700 bg-black/40 p-5">
            <h3 className="font-semibold mb-2">App Store Availability</h3>
            <p className="text-sm text-gray-400 mb-4">
              Select where this app is available. You can choose one store or both.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <label className="flex items-center gap-3 rounded-lg border border-gray-700 p-4 cursor-pointer hover:border-blue-500">
                <input
                  type="checkbox"
                  checked={playStoreEnabled}
                  onChange={(e) => setPlayStoreEnabled(e.target.checked)}
                  className="h-5 w-5 accent-blue-500"
                />
                <span className="font-medium">Google Play Store</span>
              </label>

              <label className="flex items-center gap-3 rounded-lg border border-gray-700 p-4 cursor-pointer hover:border-blue-500">
                <input
                  type="checkbox"
                  checked={appleStoreEnabled}
                  onChange={(e) => setAppleStoreEnabled(e.target.checked)}
                  className="h-5 w-5 accent-blue-500"
                />
                <span className="font-medium">Apple App Store</span>
              </label>
            </div>

            {playStoreEnabled && (
              <div className="mt-4">
                <label className="block text-sm text-gray-300 mb-2">
                  Google Play Store URL
                </label>
                <input
                  type="url"
                  name="playStore"
                  value={form.playStore}
                  onChange={handleChange}
                  placeholder="https://play.google.com/store/apps/details?id=..."
                  className="w-full p-3 rounded-lg bg-gray-950 border border-gray-700 focus:border-blue-500 outline-none"
                />
              </div>
            )}

            {appleStoreEnabled && (
              <div className="mt-4">
                <label className="block text-sm text-gray-300 mb-2">
                  Apple App Store URL
                </label>
                <input
                  type="url"
                  name="appleStore"
                  value={form.appleStore}
                  onChange={handleChange}
                  placeholder="https://apps.apple.com/app/..."
                  className="w-full p-3 rounded-lg bg-gray-950 border border-gray-700 focus:border-blue-500 outline-none"
                />
              </div>
            )}
          </div>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Project Description"
            rows="5"
            className="w-full mt-4 p-3 rounded-lg bg-black border border-gray-700 focus:border-blue-500 outline-none"
          />

          {/* IMAGE UPLOAD */}

          <div className="mt-8">

            <h3 className="font-semibold mb-4">
              Project Images
            </h3>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleImageSelect}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-40 border-2 border-dashed border-gray-600 rounded-xl flex flex-col items-center justify-center gap-3 hover:border-blue-500 transition"
            >
              <ImagePlus size={35} className="text-blue-400" />

              <span>
                Select Images From Gallery
              </span>

              <span className="text-sm text-gray-400">
                JPG, PNG or WebP · Maximum 8 images
              </span>
            </button>

            {(existingImages.length > 0 || previews.length > 0) && (

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">

                {existingImages.map((image, index) => (
                  <div
                    key={`old-${index}`}
                    className="relative"
                  >
                    <img
                      src={image}
                      alt="Existing project"
                      className="w-full h-36 object-cover rounded-lg"
                    />

                    <button
                      type="button"
                      onClick={() => removeExistingImage(index)}
                      className="absolute top-2 right-2 bg-red-600 p-2 rounded-full"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}

                {previews.map((image, index) => (
                  <div
                    key={`new-${index}`}
                    className="relative"
                  >
                    <img
                      src={image}
                      alt="New project"
                      className="w-full h-36 object-cover rounded-lg"
                    />

                    <button
                      type="button"
                      onClick={() => removeNewImage(index)}
                      className="absolute top-2 right-2 bg-red-600 p-2 rounded-full"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}

              </div>
            )}

          </div>

          {/* FORM BUTTONS */}

          <div className="flex flex-wrap gap-4 mt-8">

            <button
              onClick={saveProject}
              disabled={saving}
              className="bg-blue-600 px-7 py-3 rounded-lg hover:bg-blue-500 disabled:opacity-50 transition"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Project"
                  : "Publish Project"}
            </button>

            {editingId && (
              <button
                onClick={() => {
                  resetForm()
                  setStatus("")
                }}
                className="bg-gray-700 px-6 py-3 rounded-lg hover:bg-gray-600"
              >
                Cancel
              </button>
            )}

          </div>

          {status && (
            <p className="mt-5 text-sm text-gray-300">
              {status}
            </p>
          )}

        </div>

        {/* EXISTING PROJECTS */}

        <div className="flex justify-between items-center flex-wrap gap-4 mb-6">

          <h2 className="text-2xl font-bold">
            Existing Projects ({projects.length})
          </h2>

          <button
            onClick={fetchProjects}
            className="bg-gray-800 px-4 py-2 rounded-lg hover:bg-gray-700"
          >
            Refresh Projects
          </button>

        </div>

        {loading ? (

          <p className="text-gray-400">
            Loading projects...
          </p>

        ) : projects.length === 0 ? (

          <p className="text-gray-400">
            No projects were returned by the server.
          </p>

        ) : (

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {projects.map(project => (

              <div
                key={project._id}
                className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden"
              >

                {project.images?.[0] ? (

                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />

                ) : (

                  <div className="h-48 bg-gray-800 flex items-center justify-center text-gray-500">
                    No image
                  </div>

                )}

                <div className="p-5">

                  <h3 className="text-xl font-semibold mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-5">
                    {project.description}
                  </p>

                  {project.tech?.length > 0 && (

                    <div className="flex flex-wrap gap-2 mb-5">

                      {project.tech.map((tech, index) => (
                        <span
                          key={index}
                          className="text-xs bg-blue-600/20 text-blue-400 px-2 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}

                    </div>

                  )}

                  <div className="flex gap-3">

                    <button
                      onClick={() => editProject(project)}
                      className="flex items-center gap-2 bg-yellow-500 text-black px-4 py-2 rounded-lg hover:bg-yellow-400"
                    >
                      <Edit size={16} />
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProject(project._id)}
                      className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded-lg hover:bg-red-500"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  )
}

export default Admin