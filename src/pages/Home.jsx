import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  const [darkMode, setDarkMode] = useState(true);

  const features = [
    {
      title: "English & Amharic",
      desc: "Practice typing seamlessly in both languages.",
      icon: "🌍",
    },
    {
      title: "Real-Time Feedback",
      desc: "Track speed and accuracy instantly while typing.",
      icon: "⚡",
    },
    {
      title: "Virtual Keyboard",
      desc: "Learn Ge’ez layouts with interactive keyboard support.",
      icon: "⌨",
    },
    {
      title: "Multiple Modes",
      desc: "Choose timer modes and typing challenges.",
      icon: "⏱",
    },
    {
      title: "Modern Interface",
      desc: "Minimal and distraction-free typing experience.",
      icon: "✨",
    },
    {
      title: "Ethiopian Inspired",
      desc: "Beautiful design inspired by Ethiopian culture.",
      icon: "🇪🇹",
    },
  ];

  return (
    <div
      className={`min-h-screen overflow-hidden transition-all duration-300 ${
        darkMode ? "bg-black text-white" : "bg-gray-50 text-black"
      }`}
    >
      {/* Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-28 px-6">
        {/* Background Glow */}

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-2 items-center relative z-10">
          {/* LEFT SIDE */}
          <div>
            <h1 className="mt-8 text-xl md:text-2xl font-black leading-tight">
              Type Faster.<span className="text-yellow-400">Type Smarter.</span>
              In English & Amharic.
            </h1>

            <p
              className={`mt-8 text-lg leading-8 max-w-2xl ${
                darkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              AbugidaType is a modern bilingual typing practice platform
              designed for English and Amharic (Ge’ez) typing. Improve your
              speed, accuracy, and keyboard familiarity through a beautiful and
              interactive experience.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center gap-5 mt-10">
              <button className="bg-yellow-400 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 hover:bg-yellow-300 transition duration-300 shadow-lg shadow-yellow-400/20">
                Start Test
              </button>

              <button
                className={`px-8 py-4 rounded-2xl border font-semibold transition duration-300 ${
                  darkMode
                    ? "border-zinc-700 hover:bg-zinc-900"
                    : "border-gray-300 hover:bg-gray-200"
                }`}
              >
                Guide
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-16">
              <div>
                <h2 className="text-4xl font-black text-yellow-400">2+</h2>

                <p className="text-gray-400 mt-2">Languages</p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-yellow-400">98%</h2>

                <p className="text-gray-400 mt-2">Accuracy</p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-yellow-400">Live</h2>

                <p className="text-gray-400 mt-2">Feedback</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex justify-center">
            {/* Main Card */}
            <div
              className={`relative w-full max-w-lg rounded-[35px] p-8 border shadow-2xl ${
                darkMode
                  ? "bg-zinc-900/80 border-zinc-800"
                  : "bg-white border-gray-200"
              } backdrop-blur-xl`}
            >
              {/* Top Dots */}
              <div className="flex gap-2 mb-8">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>

              {/* Typing Box */}
              <div
                className={`rounded-3xl p-6 text-lg leading-9 border ${
                  darkMode
                    ? "bg-black border-zinc-800 text-gray-300"
                    : "bg-gray-100 border-gray-200 text-gray-700"
                }`}
              >
                አቡጊዳ ታይፕ helps you practice both English and Amharic typing with
                real-time feedback and interactive keyboard learning tools.
              </div>

              {/* Keyboard */}
              <div className="grid grid-cols-10 gap-2 mt-8">
                {[
                  "ሀ",
                  "ለ",
                  "መ",
                  "ሰ",
                  "ረ",
                  "ቀ",
                  "በ",
                  "ተ",
                  "ነ",
                  "አ",
                  "Q",
                  "W",
                  "E",
                  "R",
                  "T",
                  "Y",
                  "U",
                  "I",
                  "O",
                  "P",
                ].map((key, index) => (
                  <div
                    key={index}
                    className={`aspect-square rounded-xl flex items-center justify-center font-bold text-sm transition duration-300 hover:scale-110 cursor-pointer ${
                      darkMode
                        ? "bg-zinc-800 hover:bg-yellow-400 hover:text-black"
                        : "bg-gray-200 hover:bg-yellow-400 hover:text-black"
                    }`}
                  >
                    {key}
                  </div>
                ))}
              </div>

              {/* Bottom Bar */}
              <div className="flex justify-between mt-8">
                <div>
                  <p className="text-gray-400 text-sm">Speed</p>

                  <h3 className="text-2xl font-bold text-yellow-400">
                    185 WPM
                  </h3>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Accuracy</p>

                  <h3 className="text-2xl font-bold text-yellow-400">98%</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      {/* FEATURES SECTION */}
      <section
        className={`py-24 px-6 ${darkMode ? "bg-zinc-950" : "bg-gray-100"}`}
      >
        <div className="max-w-6xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-16">
            <p className="text-yellow-400 font-semibold tracking-[0.3em] uppercase">
              Features
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-5">
              Everything You Need To
              <span className="text-yellow-400"> Improve Typing</span>
            </h2>

            <p
              className={`mt-6 text-lg max-w-2xl mx-auto leading-8 ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Built for fast, modern, and distraction-free typing practice in
              English and Amharic.
            </p>
          </div>

          {/* Feature List */}
          <div
            className={`rounded-[30px] overflow-hidden border ${
              darkMode ? "border-zinc-800 bg-black" : "border-gray-200 bg-white"
            }`}
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-3 gap-5 items-center px-8 py-7 transition duration-300 border-b last:border-b-0 ${
                  darkMode
                    ? "border-zinc-800 hover:bg-zinc-900"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                {/* Number */}
                <div className="flex items-center gap-5">
                  <span className="text-yellow-400 text-2xl font-black">
                    0{index + 1}
                  </span>

                  <div
                    className={`h-[1px] w-16 ${
                      darkMode ? "bg-zinc-700" : "bg-gray-300"
                    }`}
                  ></div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold">{feature.title}</h3>

                {/* Description */}
                <p
                  className={`leading-7 ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Footer */}
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default Home;
