import { Link } from "react-router-dom";
import { useContext } from "react";
import { FaHeart, FaMoon, FaSearch, FaUserCircle } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";

function Navbar({ searchTerm, setSearchTerm }) {
  // Get values from Theme Context
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0F1117]/90 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        {/* Logo */}
        <Link to="/home">
          <h1 className="text-4xl font-extrabold text-blue-600 cursor-pointer transition duration-300 ">
            StreamFlix
          </h1>
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          {/* Search */}
          <div
            className="
    flex
    items-center
    bg-[#1B1D27]
    rounded-full
    px-4
    py-2
    border
    border-transparent
    transition-all
    duration-300
    focus-within:border-red-500
    focus-within:shadow-lg
    focus-within:shadow-red-600/30
  "
          >
            <FaSearch className="text-gray-400 mr-3" />

            <input
              type="text"
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="
bg-transparent
outline-none
text-white
placeholder-gray-400
w-56
transition-all
duration-300
focus:w-72
"
            />
          </div>

          {/* Watchlist */}
          <Link to="/watchlist">
            <FaHeart className="text-3xl text-red-500 cursor-pointer transition duration-300 hover:scale-125" />
          </Link>

          {/* Profile */}
          <FaUserCircle className="text-3xl text-gray-300 cursor-pointer transition duration-300 hover:text-white hover:scale-125" />

          {/* Dark Mode */}
          <button onClick={toggleTheme}>
            <FaMoon
              className={`text-3xl cursor-pointer transition duration-500 hover:rotate-180 hover:scale-125 ${
                darkMode ? "text-yellow-400" : "text-gray-700"
              }`}
            />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
