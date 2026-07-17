import { FaPlay } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
function Landing() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-950 text-white">
      {/* Navbar */}

      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-4xl font-bold text-blue-600">StreamFlix</h1>

        <button
          onClick={() => navigate("/login")}
          className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg font-semibold transition"
        >
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col justify-center items-center text-center mt-32">
        <h2 className="text-6xl font-extrabold mb-6">
          Every Story Begins
          <br />
          With a Click
        </h2>

        <p className="text-gray-300 text-xl mb-10">
          Discover • Explore • Watch
        </p>

        <button
          onClick={() => navigate("/login")}
          className="flex items-center gap-3 bg-red-600 hover:bg-red-700 px-8 py-4 rounded-xl text-lg font-bold transition"
        >
          <FaPlay />
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Landing;
