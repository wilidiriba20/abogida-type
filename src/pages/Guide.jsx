import { useState } from "react";

// Full data structure template for the 34 primary consonant series
const AMHARIC_SERIES = [
  { base: "H", rows: ["ሀ", "ሁ", "ሂ", "ሃ", "ሄ", "ህ", "ሆ", "ኋ"] },
  { base: "L", rows: ["ለ", "ሉ", "ሊ", "ላ", "ሌ", "ል", "ሎ", "ሏ"] },
  { base: "H'", rows: ["ሐ", "ሑ", "ሒ", "ሓ", "ሔ", "ሕ", "ሖ", "ሗ"] },
  { base: "M", rows: ["መ", "ሙ", "ሚ", "ማ", "ሜ", "ም", "ሞ", "ሟ"] },
  { base: "S", rows: ["ሠ", "ሡ", "ሢ", "ሣ", "ሤ", "ሥ", "ሦ", "ሧ"] },
  { base: "R", rows: ["ረ", "ሩ", "ሪ", "ራ", "ሬ", "ር", "ሮ", "ሯ"] },
  { base: "S", rows: ["ሰ", "ሱ", "ሲ", "ሳ", "ሴ", "ስ", "ሶ", "ሷ"] },
  { base: "Sh", rows: ["ሸ", "ሹ", "ሺ", "ሻ", "ሼ", "ሽ", "ሾ", "ሿ"] },
  { base: "Q", rows: ["ቀ", "ቁ", "ቂ", "ቃ", "ቄ", "ቅ", "ቆ", "ቋ"] },
  { base: "B", rows: ["በ", "ቡ", "ቢ", "ባ", "ቤ", "ብ", "ቦ", "ቧ"] },
  { base: "V", rows: ["ቨ", "ቩ", "ቪ", "ቫ", "ቬ", "ቭ", "ቮ", "ቯ"] },
  { base: "T", rows: ["ተ", "ቱ", "ቲ", "ታ", "ቴ", "ት", "ቶ", "ቷ"] },
  { base: "Ch", rows: ["ቸ", "ቹ", "ቺ", "ቻ", "ቼ", "ች", "ቾ", "ቿ"] },
  { base: "H¨", rows: ["ኀ", "ኁ", "ኂ", "ኃ", "ኄ", "ኅ", "ኆ", "ኋ"] },
  { base: "N", rows: ["ነ", "ኑ", "ኒ", "ና", "ኔ", "ን", "ኖ", "ኗ"] },
  { base: "Ny", rows: ["ኘ", "ኙ", "ኚ", "ኛ", "ኜ", "ኝ", "ኞ", "ኟ"] },
  { base: "A", rows: ["አ", "ኡ", "ኢ", "ኣ", "ኤ", "እ", "ኦ", "ኧ"] },
  { base: "K", rows: ["ከ", "ኩ", "ኪ", "ካ", "ኬ", "ክ", "ኮ", "ኳ"] },
  { base: "H`", rows: ["ኸ", "ኹ", "ኺ", "ኻ", "ኼ", "ኽ", "ኾ", "ዃ"] },
  { base: "W", rows: ["ወ", "ዉ", "ዊ", "ዋ", "ዌ", "ው", "ዎ", "፟"] },
  { base: "A`", rows: ["ዐ", "ዑ", "ዒ", "ዓ", "ዔ", "ዕ", "ዖ", "ዐ"] },
  { base: "Z", rows: ["ዘ", "ዙ", "ዚ", "ዛ", "ዜ", "ዝ", "ዞ", "ዟ"] },
  { base: "Zh", rows: ["ዠ", "ኙ", "ዢ", "ዣ", "ዠ", "ዥ", "ዦ", "ዧ"] },
  { base: "Y", rows: ["የ", "ዩ", "ይ", "ያ", "ዬ", "ይ", "ዮ", "የ"] },
  { base: "D", rows: ["ደ", "ዱ", "ዲ", "ዳ", "ዴ", "ድ", "ዶ", "ዷ"] },
  { base: "J", rows: ["ጀ", "ጁ", "ጂ", "ጃ", "ጄ", "ጅ", "ጆ", "ጇ"] },
  { base: "G", rows: ["ገ", "ጉ", "ጊ", "ጋ", "ጌ", "ግ", "ጎ", "ጓ"] },
  { base: "T`", rows: ["ጠ", "ጡ", "ጢ", "ጣ", "ጤ", "ጥ", "ጦ", "ጧ"] },
  { base: "Ch`", rows: ["ጨ", "ጩ", "ጪ", "ጫ", "ጬ", "ጭ", "ጮ", "ጯ"] },
  { base: "P`", rows: ["ጰ", "ጶ", "ጲ", "ጳ", "ጴ", "ጵ", "ጶ", "ጷ"] },
  { base: "Ts`", rows: ["ጸ", "ጹ", "ጺ", "ጻ", "ጼ", "ጽ", "ጾ", "ጿ"] },
  { base: "Ts¨", rows: ["ፀ", "ፁ", "ፂ", "ፃ", "ፄ", "ፅ", "ፆ", "ፀ"] },
  { base: "F", rows: ["ፈ", "ፉ", "ፊ", "ፋ", "ፌ", "ፍ", "ፎ", "ፏ"] },
  { base: "P", rows: ["ፐ", "ፑ", "ፒ", "ፓ", "ፔ", "ፕ", "ፖ", "ፗ"] },
];

const ITEMS_PER_PAGE = 5;

export default function KeyboardGuidePage() {
  const [currentPage, setCurrentPage] = useState(0);

  // Calculate pagination boundaries
  const totalPages = Math.ceil(AMHARIC_SERIES.length / ITEMS_PER_PAGE);
  const startIndex = currentPage * ITEMS_PER_PAGE;
  const currentSeriesBatch = AMHARIC_SERIES.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const handleNextPage = () => {
    setCurrentPage((prevPage) => (prevPage + 1) % totalPages);
  };
  const handlePreviousPage = () => {
    setCurrentPage((prevPage) => (prevPage - 1 + totalPages) % totalPages); 
  };

  return (
    <div className="w-full min-h-screen bg-[#0f0f0f] text-[#e0e0e0] font-sans antialiased px-4 py-12 md:py-16 selection:bg-[#facc15] selection:text-black">
      <div className="max-w-6xl mx-auto space-y-16">
        <header className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Keyboard Guide
          </h1>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed font-normal">
            Definitive reference for the Abugida typing system and English touch
            typing ergonomics.
          </p>

          <div className="inline-flex items-center p-1 bg-[#161616] border border-zinc-800 rounded-xl mt-4">
            <button className="px-5 py-2.5 bg-[#facc15] text-black font-semibold text-xs md:text-sm rounded-lg transition-all shadow-lg shadow-yellow-500/10">
              Amharic (አማርኛ)
            </button>
          </div>
        </header>

        <section className="space-y-6">
          <div className="flex items-center space-x-2 text-[#facc15]">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 14l9-5-9-5-9 5 9 5z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
              />
            </svg>
            <h2 className="text-xs font-bold uppercase tracking-widest">
              The Abugida Logic
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xl font-semibold text-white tracking-wide">
                Consonant-Vowel Mapping
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
                Typing in Amharic follows a phonetic pattern. Press a base
                consonant followed by one of the 7 vowels to produce the desired
                Fidel.
              </p>

              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 pt-2">
                <div className="bg-[#161616] border border-zinc-800/80 rounded-lg p-3 text-center space-y-1">
                  <span className="block text-[10px] text-gray-500 font-medium">
                    1st: ä
                  </span>
                  <span className="inline-block px-1.5 py-0.5 bg-zinc-800 text-yellow-500 font-mono text-[11px] rounded">
                    e
                  </span>
                  <span className="block text-xl text-white pt-1 font-semibold">
                    ሀ
                  </span>
                </div>
                <div className="bg-[#161616] border border-zinc-800/80 rounded-lg p-3 text-center space-y-1">
                  <span className="block text-[10px] text-gray-500 font-medium">
                    2nd: u
                  </span>
                  <span className="inline-block px-1.5 py-0.5 bg-zinc-800 text-yellow-500 font-mono text-[11px] rounded">
                    u
                  </span>
                  <span className="block text-xl text-white pt-1 font-semibold">
                    ሁ
                  </span>
                </div>
                <div className="bg-[#161616] border border-zinc-800/80 rounded-lg p-3 text-center space-y-1">
                  <span className="block text-[10px] text-gray-500 font-medium">
                    3rd: i
                  </span>
                  <span className="inline-block px-1.5 py-0.5 bg-zinc-800 text-yellow-500 font-mono text-[11px] rounded">
                    i
                  </span>
                  <span className="block text-xl text-white pt-1 font-semibold">
                    ሂ
                  </span>
                </div>
                <div className="bg-[#161616] border border-zinc-800/80 rounded-lg p-3 text-center space-y-1">
                  <span className="block text-[10px] text-gray-500 font-medium">
                    4th: a
                  </span>
                  <span className="inline-block px-1.5 py-0.5 bg-zinc-800 text-yellow-500 font-mono text-[11px] rounded">
                    a
                  </span>
                  <span className="block text-xl text-white pt-1 font-semibold">
                    ሃ
                  </span>
                </div>
                <div className="bg-[#161616] border border-zinc-800/80 rounded-lg p-3 text-center space-y-1">
                  <span className="block text-[10px] text-gray-500 font-medium">
                    5th: ie
                  </span>
                  <span className="inline-block px-1.5 py-0.5 bg-zinc-800 text-yellow-500 font-mono text-[11px] rounded">
                    ie
                  </span>
                  <span className="block text-xl text-white pt-1 font-semibold">
                    ሄ
                  </span>
                </div>
                <div className="bg-[#161616] border border-zinc-800/80 rounded-lg p-3 text-center space-y-1">
                  <span className="block text-[10px] text-gray-500 font-medium">
                    6th: e
                  </span>
                  <span className="inline-block px-1.5 py-0.5 bg-zinc-800 text-yellow-500 font-mono text-[11px] rounded">
                    l
                  </span>
                  <span className="block text-xl text-white pt-1 font-semibold">
                    ህ
                  </span>
                </div>
                <div className="bg-[#161616] border border-zinc-800/80 rounded-lg p-3 text-center space-y-1">
                  <span className="block text-[10px] text-gray-500 font-medium">
                    7th: o
                  </span>
                  <span className="inline-block px-1.5 py-0.5 bg-zinc-800 text-yellow-500 font-mono text-[11px] rounded">
                    o
                  </span>
                  <span className="block text-xl text-white pt-1 font-semibold">
                    ሆ
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#141414] border border-zinc-800 rounded-xl p-5 space-y-4">
              <div className="flex items-center space-x-2 text-[#facc15]">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 10l7-7 7 7M5 14l7 7 7-7"
                  />
                </svg>
                <h4 className="text-xs font-bold uppercase tracking-wider">
                  Modifier Logic
                </h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                The{" "}
                <span className="px-1.5 py-0.5 bg-zinc-800 border border-zinc-700 rounded text-yellow-500 font-mono text-[11px]">
                  Shift
                </span>{" "}
                key is used for homophones (e.g., ሰ vs ሠ) or specialized sounds.
              </p>
              <div className="space-y-1.5 text-xs font-mono pt-1">
                <div className="flex justify-between items-center py-1 border-b border-zinc-800/50">
                  <span className="text-gray-500">Lowercase: s</span>
                  <span className="text-white font-sans text-sm">ሰ</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-gray-500">Shift + s:</span>
                  <span className="text-white font-sans text-sm">ሠ</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="sm:flex sm:items-end sm:justify-between space-y-2 sm:space-y-0">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-white tracking-wide">
                Fidel Mastery Chart
              </h2>
              <p className="text-gray-400 text-xs sm:text-sm">
                Showing series {startIndex + 1} -{" "}
                {Math.min(startIndex + ITEMS_PER_PAGE, AMHARIC_SERIES.length)}{" "}
                of {AMHARIC_SERIES.length}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-wider text-gray-500">
              <div className="flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-600"></span>
                <span>1st</span>
              </div>
              <div className="flex items-center space-x-1">
                <span class="w-1.5 h-1.5 rounded-full bg-zinc-500"></span>
                <span>2nd</span>
              </div>
              <div className="flex items-center space-x-1">
                <span class="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
                <span>3rd</span>
              </div>
              <div className="flex items-center space-x-1">
                <span class="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
                <span>4th</span>
              </div>
              <div className="flex items-center space-x-1">
                <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span>5th</span>
              </div>
            </div>
          </div>

          <div className="w-full overflow-x-auto border border-zinc-800 rounded-xl bg-[#131313]">
            <table className="w-full table-auto border-collapse text-center text-sm">
              <thead>
                <tr class="border-b border-zinc-800 bg-[#181818]/50 text-gray-500 font-medium text-[11px] uppercase tracking-wider">
                  <th className="px-4 py-3.5 text-left font-semibold text-zinc-400 pl-6">
                    Base
                  </th>
                  <th className="px-4 py-3.5">ä (e)</th>
                  <th className="px-4 py-3.5">u</th>
                  <th className="px-4 py-3.5">i</th>
                  <th className="px-4 py-3.5">a</th>
                  <th className="px-4 py-3.5">ie (ie)</th>
                  <th className="px-4 py-3.5">e (l)</th>
                  <th className="px-4 py-3.5">o</th>
                  <th className="px-4 py-3.5 pr-6">wa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/40 text-lg text-white">
                {currentSeriesBatch.map((item, index) => (
                  <tr
                    key={index}
                    className="hover:bg-zinc-800/20 transition-colors group"
                  >
                    <td className="px-4 py-4 text-left font-bold text-[#facc15] pl-6 text-base">
                      {item.base}
                    </td>
                    {item.rows.map((fidel, fIdx) => (
                      <td
                        key={fIdx}
                        className={`px-4 py-4 transition-colors ${fIdx === 0 ? "group-hover:text-[#facc15]" : ""} ${fIdx === 7 ? "pr-6 text-zinc-500 text-base" : ""}`}
                      >
                        {fidel}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-center pt-2">
            
              <button
                onClick={handlePreviousPage}
                className="inline-flex items-center space-x-2 mr-16 px-5 py-2.5 bg-[#161616] border border-zinc-800 rounded-xl text-xs font-semibold text-white hover:bg-zinc-800 hover:border-zinc-700 transition-all active:scale-95"
              >
                <svg
                  className="w-3.5 h-3.5 text-gray-400 transform rotate-90"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
                <span>Previous</span>
              </button>
           
            <button
              onClick={handleNextPage}
              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#161616] border border-zinc-800 rounded-xl text-xs font-semibold text-white hover:bg-zinc-800 hover:border-zinc-700 transition-all active:scale-95"
            >
              <span>Next</span>
              <svg
                className="w-3.5 h-3.5 text-gray-400 transform -rotate-90"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
        </section>

        {/* Remaining Diqala Fidels, Punctuation and Footer sections stay exactly the same */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="bg-[#141414] border border-zinc-800/80 rounded-2xl p-6 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-[#facc15]">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                <h3 className="text-base font-bold tracking-wide text-white">
                  Diqala Fidels
                </h3>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Labialized consonants blended with 'w'. These include the unique
                5-form series for Velar sounds and isolated blends.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] font-bold text-[#facc15] uppercase tracking-wider">
                Velar Labialized Series (5-Form)
              </h4>
              <div className="overflow-x-auto border border-zinc-800/60 rounded-xl bg-[#181818]/40">
                <table className="w-full text-center text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800 text-gray-500 text-[10px]">
                      <th className="p-2 font-medium">Base</th>
                      <th className="p-2 font-medium">wä (we)</th>
                      <th className="p-2 font-medium">wu</th>
                      <th className="p-2 font-medium">wi</th>
                      <th className="p-2 font-medium">wa</th>
                      <th className="p-2 font-medium">wé (wie)</th>
                    </tr>
                  </thead>
                  <tbody className="text-base text-white divide-y divide-zinc-800/30">
                    <tr>
                      <td className="p-2 font-bold text-[#facc15] text-xs">
                        Q
                      </td>
                      <td className="p-2">ቈ</td>
                      <td className="p-2">ቊ</td>
                      <td className="p-2">ቋ</td>
                      <td className="p-2">ቜ</td>
                      <td className="p-2">ኵ</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-bold text-[#facc15] text-xs">
                        H
                      </td>
                      <td className="p-2">ኈ</td>
                      <td className="p-2">ኊ</td>
                      <td className="p-2">ኋ</td>
                      <td className="p-2">ኌ</td>
                      <td className="p-2">ኍ</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-bold text-[#facc15] text-xs">
                        K
                      </td>
                      <td className="p-2">ኰ</td>
                      <td className="p-2">ኲ</td>
                      <td className="p-2">ኳ</td>
                      <td className="p-2">ኴ</td>
                      <td className="p-2">ኵ</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-bold text-[#facc15] text-xs">
                        G
                      </td>
                      <td className="p-2">ጐ</td>
                      <td className="p-2">ጒ</td>
                      <td className="p-2">ጓ</td>
                      <td className="p-2">ጔ</td>
                      <td className="p-2">ጕ</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] font-bold text-[#facc15] uppercase tracking-wider">
                Isolated "Wa" Blends
              </h4>
              <div className="grid grid-cols-6 gap-2">
                {[
                  "ሏ",
                  "ሟ",
                  "ሯ",
                  "ሷ",
                  "ሻ",
                  "ቧ",
                  "ቷ",
                  "ቿ",
                  "ኗ",
                  "ኟ",
                  "ዟ",
                  "፟",
                ].map((fidel, i) => (
                  <div
                    key={i}
                    className="bg-[#191919] border border-zinc-800 p-2.5 rounded-lg text-center text-sm text-white font-medium hover:border-[#facc15]/40 cursor-pointer transition-all"
                  >
                    {fidel}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#141414] border border-zinc-800/80 rounded-2xl p-6 space-y-5">
            <div className="flex items-center space-x-2 text-[#facc15]">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />
              </svg>
              <h3 className="text-base font-bold tracking-wide text-white">
                Ethiopic Punctuation
              </h3>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  name: "Hulet Neteb",
                  label: "Word Separator",
                  char: "፡",
                  key: "Space / :",
                },
                {
                  name: "Arat Neteb",
                  label: "Full Stop (Period)",
                  char: "።",
                  key: ".",
                },
                { name: "Netela Sereze", label: "Comma", char: "፣", key: "," },
                {
                  name: "Hulet Sereze",
                  label: "Semicolon",
                  char: "፤",
                  key: ";",
                },
                {
                  name: "Amharic Colon",
                  label: "Colon",
                  char: "፥",
                  key: "Shift + :",
                },
                {
                  name: "Preface Colon",
                  label: "Introduction Mark",
                  char: "፦",
                  key: "Shift + _",
                },
                {
                  name: "Question Mark",
                  label: "Questioning",
                  char: "፧",
                  key: "Shift + ?",
                },
              ].map((punc, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-[#181818]/60 border border-zinc-800 rounded-xl"
                >
                  <div className="space-y-0.5">
                    <h5 className="text-xs font-semibold text-white">
                      {punc.name}
                    </h5>
                    <p className="text-[10px] text-gray-500 uppercase font-mono">
                      {punc.label}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-lg font-semibold text-yellow-500 font-sans">
                      {punc.char}
                    </span>
                    <span className="px-2 py-1 bg-zinc-800 border border-zinc-700/60 rounded text-[11px] text-gray-400 font-mono">
                      {punc.key}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative bg-[#facc15] rounded-3xl p-8 md:p-12 overflow-hidden shadow-2xl shadow-yellow-500/10">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-x-12 translate-y-12">
            <svg
              className="w-80 h-80 text-black"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 4C6.48 4 2 8.48 2 14c0 1.93.55 3.73 1.5 5.26l1.43-1.43C4.34 16.74 4 15.4 4 14c0-4.41 3.59-8 8-8s8 3.59 8 8c0 1.4-.34 2.74-1.93 3.83l1.43 1.43C21.45 17.73 22 15.93 22 14c0-5.52-4.48-10-10-10zm0 3c-3.87 0-7 3.13-7 7 0 1.01.23 1.97.62 2.85l1.44-1.44C6.39 14.93 6 14.48 6 14c0-3.31 2.69-6 6-6s6 2.69 6 3.31c0 .48-.39.93-.06 1.41l1.44 1.44c.39-.88.62-1.84.62-2.85 0-3.87-3.13-7-7-7zm1 5h-2v3h2v-3zm3.12 1.38l-1.41 1.41 2.12 2.12 1.41-1.41-2.12-2.12z" />
            </svg>
          </div>

          <div className="relative z-10 max-w-xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-black tracking-tight">
              Ready to test your speed?
            </h2>
            <p className="text-zinc-900 text-xs md:text-sm leading-relaxed max-w-md mx-auto font-medium opacity-85">
              Start a typing test now and see how you rank against the global
              community in both Amharic and English.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button className="w-full sm:w-auto px-6 py-3 bg-[#1c1917] text-[#facc15] font-bold text-xs md:text-sm rounded-xl shadow-xl hover:bg-black transition-all">
                Start Typing Test
              </button>
              <button className="w-full sm:w-auto px-6 py-3 bg-transparent border border-black/30 text-black font-bold text-xs md:text-sm rounded-xl hover:bg-black/5 transition-all">
                Create Profile
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
