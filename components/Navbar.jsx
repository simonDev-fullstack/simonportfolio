export default function Navbar() {
  return (
    <nav className="w-full bg-white/80 backdrop-blur-lg shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold">
          <span className="text-blue-600">Simon's</span>
          <span className="text-pink-600 ml-1">Portfolio</span>
        </h1>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-semibold">
          <li className="hover:text-blue-600 transition">Home</li>
          <li className="hover:text-pink-600 transition">Projects</li>
          <li className="hover:text-blue-600 transition">Skills</li>
          <li className="hover:text-pink-600 transition">Contact</li>
        </ul>

        {/* Button */}
        <button className="md:block hidden px-4 py-2 bg-linear-to-r from-blue-600 to-pink-600 text-white rounded-lg shadow-md hover:opacity-90 transition">
          Download CV
        </button>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 text-gray-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </div>

      </div>
    </nav>
  );
}
