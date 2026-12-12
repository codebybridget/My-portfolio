import { useLocation } from "react-router-dom"

function Navbar() {
  const location = useLocation()

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Discover", href: "#services" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ]

  const getLink = (href) => {
    // On the homepage, use normal section links.
    // On Admin or another page, return to the homepage section.
    return location.pathname === "/"
      ? href
      : `/${href}`
  }

  return (
    <nav className="sticky top-4 mx-auto max-w-6xl rounded-xl backdrop-blur-lg bg-black/70 border border-gray-800 shadow-lg z-50">

      <div className="flex justify-between items-center px-6 py-4">

        <a href="/" className="font-bold text-xl text-white">
          Bridget<span className="text-blue-500">.dev</span>
        </a>

        <div className="flex flex-wrap items-center gap-5 text-sm">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={getLink(link.href)}
              className="text-gray-300 hover:text-blue-400 transition"
            >
              {link.name}
            </a>
          ))}

          <a
            href="/login"
            className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-white transition"
          >
            Admin
          </a>

        </div>

      </div>

    </nav>
  )
}

export default Navbar