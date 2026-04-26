import { useState } from "react";
import MatchCard from "./MatchCard";

const CRICKET_GRADIENT =
  "bg-gradient-to-r from-orange-500 via-red-500 to-red-600";

// Matches the icon circle's warm palette (yellow → orange → red)
const CRICKET_HOVER_GRADIENT = "linear-gradient(to right, #facc15, #fb923c, #ef4444)";
const CRICKET_GLOW = "rgba(251,115,22,0.38)";

const kohliStats = [
  { label: "Int'l Runs",  value: "27,063", icon: "🏏" },
  { label: "Centuries",   value: "80",     icon: "💯" },
  { label: "Half-100s",   value: "143",    icon: "📊" },
  { label: "Batting Avg", value: "53.7",   icon: "📈" },
  { label: "World Cups",  value: "2×",     icon: "🏆" },
  { label: "Rating",      value: "9.9",    icon: "⭐" },
];

const cricketMatches = [
  {
    status: "live",
    teamA: { name: "India", badge: "🇮🇳", color: "#ec4e22" },
    teamB: { name: "South Africa", badge: "🇿🇦", color: "#fcf570" },
    time: "LIVE · 12.3 ov",
    location: "Chennai",
  },
  {
    status: "live",
    teamA: { name: "India", badge: "🇮🇳", color: "#ec4e22" },
    teamB: { name: "Bangladesh", badge: "🇧🇩", color: "#fcf570" },
    time: "LIVE · 34.1 ov",
    location: "Colombo",
  },
  {
    status: "upcoming",
    teamA: { name: "India", badge: "🇮🇳", color: "#ec4e22" },
    teamB: { name: "New Zealand", badge: "🇳🇿", color: "#fcf570" },
    time: "6:00 PM",
    location: "Kolkata",
  },
  {
    status: "upcoming",
    teamA: { name: "India", badge: "🇮🇳", color: "#ec4e22" },
    teamB: { name: "Pakistan", badge: "🇵🇰", color: "#fcf570" },
    time: "2:30 PM",
    location: "Lahore",
  },
];

function StatCard({ s }) {
  const [hovered, setHovered] = useState(false);
  const isDark = document.documentElement.classList.contains("dark");
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={hovered && !isDark ? { background: CRICKET_HOVER_GRADIENT, transform: "scale(1.07)" } : {}}
      className={`relative rounded-xl p-3 text-center transition-all duration-300 cursor-pointer flex-shrink-0 w-28 sm:w-32 lg:w-auto
        ${hovered ? "shadow-xl z-10 dark:bg-navy-600" : "bg-gray-50 dark:bg-navy-700"}`}
    >
      <div className="text-2xl mb-1">{s.icon}</div>
      <p className={`text-base sm:text-lg font-black ${hovered && !isDark ? "text-gray-900" : "text-gray-800 dark:text-white"}`}>{s.value}</p>
      <p className={`text-xs mt-0.5 leading-tight ${hovered && !isDark ? "text-gray-700" : "text-gray-400"}`}>{s.label}</p>
    </div>
  );
}

export default function CricketPanel() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? cricketMatches
      : cricketMatches.filter((m) => m.status === filter.toLowerCase());

  const visibleMatches = filtered.slice(0, 4);

  return (
    <div className="flex flex-col gap-4 p-3 sm:p-4">
      
      {/* 🔥 HERO */}
      <div
        className={`relative flex flex-col sm:flex-row rounded-2xl overflow-hidden ${CRICKET_GRADIENT} min-h-[220px] sm:min-h-[260px]`}
        style={{ boxShadow: "0 8px 32px 0 rgba(220,38,38,0.45)" }}
      >
        {/* ICON */}
        <div className="flex items-center justify-center w-full sm:w-56 py-6">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 blur-md opacity-60"></div>

            <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 flex items-center justify-center shadow-xl border-2 border-white/30">
              <div className="absolute inset-1 rounded-full bg-white/10 backdrop-blur-sm"></div>
              <span className="relative text-4xl sm:text-5xl">🏏</span>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 p-5 sm:p-6 lg:p-8 text-white">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black">
            VIRAT KOHLI
          </h1>

          <p className="text-white/80 mt-2 text-sm sm:text-base">
            🇮🇳 India · Right-hand bat
          </p>

          {/* MATCH INFO */}
          <div className="mt-4">
            <div className="flex items-center gap-3 text-lg sm:text-xl font-bold">
              <span>AXE</span>
              <span className="text-white/60 text-sm">VS</span>
              <span>MOM</span>
            </div>

            <div className="flex items-center gap-4 mt-2 text-xs sm:text-sm text-white/80">
              <div className="flex items-center gap-1.5">
                <span>🕐</span>
                <span>2:00 PM</span>
              </div>

              <div className="flex items-center gap-1.5">
                <span>📍</span>
                <span>India, UK</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
              Live Match
            </span>
            <span className="text-xs bg-white/20 px-3 py-1 rounded-full">
              Featured
            </span>
          </div>
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="bg-white dark:bg-navy-800 rounded-2xl p-4 lg:p-5 transition-colors duration-300">
        <h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white mb-3 sm:mb-4">
          Virat Kohli — Career Statistics
        </h3>
        <div className="flex gap-2 sm:gap-3 overflow-x-auto scrollbar-hide lg:grid lg:grid-cols-6 py-2">
          {kohliStats.map((s) => (
            <StatCard key={s.label} s={s} />
          ))}
        </div>
      </div>

      {/* ✅ MATCHES SECTION */}
      <div className="bg-white dark:bg-navy-800 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-sm sm:text-base">
            Latest Cricket Matches
          </h3>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden sm:inline text-sm text-gray-500">
              Filter :
            </span>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-gray-100 dark:bg-navy-700 border text-xs sm:text-sm rounded-full px-3 py-1"
            >
              <option>All</option>
              <option>Live</option>
              <option>Upcoming</option>
            </select>

            <button
              onClick={() => setFilter("All")}
              className="text-xs sm:text-sm font-semibold hover:text-yellow-600"
            >
              View All
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {visibleMatches.map((match, i) => (
            <MatchCard key={i} match={match} hoverGradient={CRICKET_HOVER_GRADIENT} glowColor={CRICKET_GLOW} />
          ))}
        </div>
      </div>

    </div>
  );
}