import { useState } from "react";
import profile from "../assets/profile.png";
import leader from "../assets/leader.png";
import guide from "../assets/gued.png";
import test from "../assets/test.png";

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b transition-all duration-300 ${
        darkMode
          ? "bg-black/90 text-white border-zinc-800"
          : "bg-white/90 text-black border-zinc-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <h1 className="text-2xl font-bold tracking-wide">
            <span className="text-yellow-400">Abugida</span>Type
          </h1>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-6 font-medium">
            <li>
              <a
                href="#"
                className="hover:text-yellow-400 transition duration-300 flex items-center gap-2"
              >
                <img
                  src={guide}
                  alt="Guide"
                  className="w-7 hover:scale-110 transition duration-300"
                />
                Guide
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-yellow-400 transition duration-300 flex items-center gap-2"
              >
                <img
                  src={test}
                  alt="Test"
                  className="w-7 hover:scale-110 transition duration-300"
                />
                Test
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-yellow-400 transition duration-300 flex items-center gap-2"
              >
                <img
                  src={leader}
                  alt="Leaderboard"
                  className="w-7 hover:scale-110 transition duration-300"
                />
                Leaderboard
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-yellow-400 transition duration-300 flex items-center gap-2"
              >
                <img
                  src={profile}
                  alt="Profile"
                  className="w-6 rounded-full border border-yellow-400 p-1 hover:scale-110 transition duration-300"
                />
                Profile
              </a>
            </li>
          </ul>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-11 h-11 rounded-full flex items-center justify-center text-lg transition duration-300 ${
              darkMode
                ? "bg-zinc-800 hover:bg-zinc-700"
                : "bg-zinc-200 hover:bg-zinc-300"
            }`}
          >
            {darkMode ? "🌙" : "☀️"}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden text-2xl px-3 py-1 rounded-lg transition ${
              darkMode ? "hover:bg-zinc-800" : "hover:bg-zinc-200"
            }`}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={`md:hidden px-6 pb-5 pt-2 space-y-4 transition-all duration-300 ${
            darkMode ? "bg-black text-white" : "bg-white text-black"
          }`}
        >
          <a
            href="#"
            className="flex items-center gap-3 hover:text-yellow-400 transition"
          >
            <img src={guide} alt="Guide" className="w-7" />
            Guide
          </a>

          <a
            href="#"
            className="flex items-center gap-3 hover:text-yellow-400 transition"
          >
            <img src={test} alt="Test" className="w-7" />
            Test
          </a>

          <a
            href="#"
            className="flex items-center gap-3 hover:text-yellow-400 transition"
          >
            <img src={leader} alt="Leaderboard" className="w-7" />
            Leaderboard
          </a>

          <a
            href="#"
            className="flex items-center gap-3 hover:text-yellow-400 transition"
          >
            <img
              src={profile}
              alt="Profile"
              className="w-6 rounded-full border border-yellow-400 p-1"
            />
            Profile
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
