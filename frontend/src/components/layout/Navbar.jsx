import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="sticky top-4 mx-auto max-w-6xl rounded-xl backdrop-blur-lg bg-black/40 border border-gray-800 shadow-lg z-40">
      <div className="flex justify-between items-center px-6 py-4">

        <Link to="/" className="font-bold text-lg">
          Bridget.dev
        </Link>

        <div className="flex gap-6 text-sm">
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

          <Link to="/login">
            Admin
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar