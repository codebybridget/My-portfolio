function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950 px-6 py-10">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">

          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-white">
              Bridget Adeyeye
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Full-Stack Web Developer
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <a href="#home" className="hover:text-blue-400 transition">
              Home
            </a>

            <a href="#about" className="hover:text-blue-400 transition">
              About
            </a>

            <a href="#skills" className="hover:text-blue-400 transition">
              Skills
            </a>

            <a href="#projects" className="hover:text-blue-400 transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-blue-400 transition">
              Contact
            </a>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Bridget Adeyeye. All Rights Reserved.
          </p>

          <p className="text-gray-600 text-xs mt-2">
            Designed and developed by Bridget Adeyeye.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer