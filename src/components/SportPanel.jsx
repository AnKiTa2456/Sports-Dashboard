import { useState } from "react";
import MatchCard from "./MatchCard";

function StatCard({ s, hoverGradient }) {
  const [hovered, setHovered] = useState(false);
  const isDark = document.documentElement.classList.contains("dark");
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={hovered && !isDark ? { background: hoverGradient, transform: "scale(1.07)" } : {}}
      className={`relative rounded-xl p-3 text-center transition-all duration-300 cursor-pointer flex-shrink-0 w-28 sm:w-32 lg:w-auto
        ${hovered ? "shadow-xl z-10 dark:bg-navy-600" : "bg-gray-50 dark:bg-navy-700"}`}
    >
      <div className="text-2xl mb-1">{s.icon}</div>
      <p className={`text-base sm:text-lg font-black ${hovered && !isDark ? "text-gray-900" : "text-gray-800 dark:text-white"}`}>{s.value}</p>
      <p className={`text-xs mt-0.5 leading-tight ${hovered && !isDark ? "text-gray-700" : "text-gray-400"}`}>{s.label}</p>
    </div>
  );
}

export default function SportPanel({ sport }) {
  const { label, gradient, player, featured, matches, hoverGradient } = sport;
  const [filter, setFilter] = useState("All");

  const visibleMatches = filter === "All"
    ? matches
    : matches.filter((m) => m.status === filter.toLowerCase());

  return (
    <div
      data-component="sport-panel"
      className="sport-panel-root flex-1 min-w-0 overflow-y-auto bg-gray-100 dark:bg-navy-900 p-3 sm:p-4 lg:p-5 flex flex-col gap-4 lg:gap-5 scrollbar-hide transition-colors duration-300"
    >

      {/* sport-panel-hero */}
      <div
        data-section="sport-panel-hero"
        className={`sport-panel-hero relative flex flex-col sm:flex-row items-stretch rounded-2xl overflow-y-auto ✅ bg-gradient-to-r ${gradient.light} ${gradient.dark} transition-colors duration-300`}
      >
        {/* sport-panel-hero-arc */}
        <div
          className="sport-panel-hero-arc absolute right-0 top-0 h-full w-2/5 opacity-0 dark:opacity-20 rounded-l-full"
          style={{ background: "radial-gradient(ellipse at right, #2e4060 0%, transparent 70%)" }}
        />

        {/* sport-panel-hero-avatar */}
        <div className="sport-panel-hero-avatar relative z-10 w-full sm:w-40 md:w-48 xl:w-56 flex-shrink-0 flex items-center justify-center py-5 sm:py-0">
          <div className={`sport-panel-hero-avatar-circle w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-b ${player.avatarBg} flex items-center justify-center text-4xl sm:text-5xl md:text-7xl shadow-2xl border-4 border-white/20`}>
            {player.emoji}
          </div>
        </div>

        {/* sport-panel-hero-info */}
        <div className="sport-panel-hero-info z-10 flex-1 py-4 px-4 sm:py-6 sm:px-5 lg:py-8 lg:px-6">
          <h1 className="sport-panel-hero-team-a text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-white tracking-wide leading-tight drop-shadow">
            {featured.teamA}
          </h1>
          <h1 className="sport-panel-hero-team-b text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-white tracking-wide leading-tight mt-1 drop-shadow">
            {featured.teamB}
          </h1>

          {/* sport-panel-hero-vs */}
          <div className="sport-panel-hero-vs flex items-center gap-3 mt-3">
            <div className={`sport-panel-hero-badge-a w-7 h-7 sm:w-8 sm:h-8 rounded-full ${featured.colorA} flex items-center justify-center text-white text-xs font-bold border-2 border-white/20`}>
              {featured.badgeA}
            </div>
            <span className="sport-panel-hero-vs-label text-white/60 text-sm font-semibold">VS</span>
            <div className={`sport-panel-hero-badge-b w-7 h-7 sm:w-8 sm:h-8 rounded-full ${featured.colorB} flex items-center justify-center text-white text-xs font-bold border-2 border-white/20`}>
              {featured.badgeB}
            </div>
          </div>

          {/* sport-panel-hero-meta */}
          <div className="sport-panel-hero-meta flex items-center gap-4 mt-2 sm:mt-3">
            <div className="sport-panel-hero-meta-time flex items-center gap-1.5 text-xs sm:text-sm text-white/80">
              <span>🕐</span><span>{featured.time}</span>
            </div>
            <div className="sport-panel-hero-meta-venue flex items-center gap-1.5 text-xs sm:text-sm text-white/80">
              <span>📍</span><span>{featured.venue}</span>
            </div>
          </div>
        </div>

        {/* sport-panel-hero-promo */}
        <div className="sport-panel-hero-promo z-10 flex-shrink-0 flex items-center justify-center px-4 sm:px-0 sm:mr-4 lg:mr-6 pb-4 sm:pb-0">
          <div className="sport-panel-hero-promo-card bg-black/30 dark:bg-transparent dark:border dark:border-white/10 rounded-2xl px-4 sm:px-5 lg:px-6 py-3 sm:py-4 backdrop-blur-sm w-full sm:w-auto text-center">
            <p className="sport-panel-promo-nationality text-white text-xs uppercase tracking-widest mb-1 opacity-70">{player.nationality}</p>
            <p className="sport-panel-promo-player-name text-white text-lg sm:text-xl font-black leading-tight">{player.name}</p>
            <p className="sport-panel-promo-player-meta text-white/70 text-xs mt-0.5">{player.position} · {player.team}</p>
            <button className="sport-panel-promo-btn mt-3 sm:mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-gray-900 font-bold text-sm px-5 sm:px-6 py-2 sm:py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-md">
              Join Now <span>›</span>
            </button>
          </div>
        </div>
      </div>

      {/* sport-panel-stats */}
      <div
        data-section="sport-panel-stats"
        className="sport-panel-stats w-full min-w-0 bg-white dark:bg-navy-800 rounded-2xl p-4 lg:p-5 transition-colors duration-300"
      >
        <h3 className="sport-panel-stats-title text-sm sm:text-base font-bold text-gray-800 dark:text-white mb-3 sm:mb-4">
          {player.name} — Career Statistics
        </h3>
        {/* sport-panel-stats-grid */}
        <div className="sport-panel-stats-grid flex gap-2 sm:gap-3 overflow-x-auto scrollbar-hide lg:grid lg:grid-cols-6 py-2">
          {player.stats.map((s) => (
            <StatCard key={s.label} s={s} hoverGradient={hoverGradient} />
          ))}
        </div>
      </div>

      {/* sport-panel-matches */}
      <div
        data-section="sport-panel-matches"
        className="sport-panel-matches w-full min-w-0 bg-white dark:bg-navy-800 rounded-2xl p-4 lg:p-5 transition-colors duration-300"
      >
        {/* sport-panel-matches-header */}
        <div className="sport-panel-matches-header flex items-center justify-between mb-3 sm:mb-4">
          <h3 className="sport-panel-matches-title text-sm sm:text-base font-bold text-gray-800 dark:text-white">
            Latest {label} Matches
          </h3>
          {/* sport-panel-matches-filter */}
          <div className="sport-panel-matches-filter flex items-center gap-2 sm:gap-3">
            <span className="sport-panel-filter-label hidden sm:inline text-sm text-gray-500 dark:text-gray-400">Filter :</span>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="sport-panel-filter-select bg-gray-100 dark:bg-navy-700 border border-gray-200 dark:border-navy-600 text-gray-600 dark:text-gray-300 text-xs sm:text-sm rounded-full px-2 sm:px-3 py-1 outline-none transition-colors"
            >
              <option>All</option>
              <option>Live</option>
              <option>Upcoming</option>
            </select>
            <button
              onClick={() => setFilter("All")}
              className="sport-panel-view-all text-xs sm:text-sm font-semibold text-gray-700 dark:text-white hover:text-yellow-600 dark:hover:text-gray-300 transition-colors whitespace-nowrap"
            >
              View All
            </button>
          </div>
        </div>

        {/* sport-panel-matches-list */}
        <div className="sport-panel-matches-list w-full flex flex-col gap-2">
          {visibleMatches.map((match, i) => (
            <div key={i} className="w-full min-w-0">
              <MatchCard match={match} hoverGradient={hoverGradient} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
