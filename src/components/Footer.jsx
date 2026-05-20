import profile from "../assets/profile.png";
import leader from "../assets/leader.png";
import guide from "../assets/gued.png";
import test from "../assets/test.png";

function Footer({ darkMode }) {
  return (
    <footer
      className={`mt-12 transition-all duration-300 ${
        darkMode
          ? "bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        {/* About */}
        <div>
          <h1 className="text-x font-bold text-yellow-400 mb-4">AbugidaType</h1>

          <p
            className={`leading-7 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            Improve your Ethiopian typing speed and accuracy with interactive
            lessons, typing tests, and leaderboards.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-2xl font-semibold text-yellow-400 mb-5">
            Quick Links
          </h2>

          <ul
            className={`space-y-3 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            <li>
              <a href="#" className="hover:text-yellow-400 transition">
                Guide
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-yellow-400 transition">
                Typing Test
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-yellow-400 transition">
                Leaderboard
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400 transition">
                Profile
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="text-2xl font-semibold text-yellow-400 mb-5">
            Contact Us
          </h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-yellow-400 ${
                darkMode
                  ? "bg-gray-800 border-gray-700 text-white"
                  : "bg-white border-gray-300 text-black"
              }`}
            />

            <input
              type="email"
              placeholder="Your Email"
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:border-yellow-400 ${
                darkMode
                  ? "bg-gray-800 border-gray-700 text-white"
                  : "bg-white border-gray-300 text-black"
              }`}
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className={`w-full px-4 py-3 rounded-lg border resize-none focus:outline-none focus:border-yellow-400 ${
                darkMode
                  ? "bg-gray-800 border-gray-700 text-white"
                  : "bg-white border-gray-300 text-black"
              }`}
            ></textarea>

            <button
              type="submit"
              className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition duration-300 w-full"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div
        className={`border-t py-5 text-center text-sm ${
          darkMode
            ? "border-gray-800 text-gray-400"
            : "border-gray-300 text-gray-600"
        }`}
      >
        © 2026 AbugidaType. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
