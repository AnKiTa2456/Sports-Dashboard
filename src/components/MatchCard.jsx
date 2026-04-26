import { useState } from "react";

const DEFAULT_GRADIENT = "linear-gradient(to right, #facc15, #fb923c, #f97316)";

export default function MatchCard({ match, hoverGradient = DEFAULT_GRADIENT, glowColor = "rgba(249,115,22,0.28)" }) {
  const [hovered, setHovered] = useState(false);

  // Read dark mode at render time (re-renders whenever App toggles theme)
  const isDark = document.documentElement.classList.contains("dark");

  // Light mode: sport gradient + glow. Dark mode: navy solid (handled via className).
  const cardStyle = hovered && !isDark
    ? { background: hoverGradient, boxShadow: `0 4px 22px 0 ${glowColor}` }
    : {};

  const textPrimary   = hovered && !isDark ? "text-gray-900"          : "text-gray-800 dark:text-white";
  const textMeta      = hovered && !isDark ? "text-gray-800"          : "text-gray-500 dark:text-gray-400";
  const textAction    = hovered && !isDark ? "text-gray-900 font-bold" : "text-gray-600 dark:text-gray-300";
  const arrowColor    = hovered && !isDark ? "text-gray-900"          : "text-gray-400 dark:text-yellow-400";
  const vsLine        = hovered && !isDark ? "bg-black/20"            : "bg-gray-200 dark:bg-navy-600";
  const vsBadge       = hovered && !isDark ? "text-gray-800 bg-black/10" : "text-gray-400 bg-gray-100 dark:bg-navy-700 dark:text-gray-400";

  return (
    <div
      data-component="match-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={cardStyle}
      className={`match-card-root w-full min-w-0 overflow-y-auto rounded-xl px-3 sm:px-4 lg:px-5 cursor-pointer transition-all duration-300 border
        ${hovered
          ? "dark:bg-navy-700 dark:border-navy-500 border-transparent shadow-md"
          : "bg-white dark:bg-navy-800 border-transparent"
        }`}
    >

      {/* ── Row 1: Teams + Heart (all screens) ── */}
      <div className="match-card-teams-row flex items-center gap-2 sm:gap-3 lg:gap-4 pt-3 pb-2 sm:py-4 min-w-0 overflow-y-auto">

        {/* match-card-team-a */}
        <div className="match-card-team-a flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
          <div
            className="match-card-team-a-badge w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 border-2 border-white/40 shadow"
            style={{ backgroundColor: match.teamA.color }}
          >
            {match.teamA.badge}
          </div>
          <span className={`match-card-team-a-name text-xs sm:text-sm font-semibold truncate ${textPrimary}`}>
            {match.teamA.name}
          </span>
        </div>

        {/* match-card-vs */}
        <div className="match-card-vs flex flex-col items-center flex-shrink-0 w-10">
          <div className={`w-px h-3 sm:h-4 ${vsLine}`} />
          <span className={`text-xs font-bold px-1.5 py-0.5 rounded my-0.5 ${vsBadge}`}>VS</span>
          <div className={`w-px h-3 sm:h-4 ${vsLine}`} />
        </div>

        {/* match-card-team-b */}
        <div className="match-card-team-b flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
          <div
            className="match-card-team-b-badge w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 border-2 border-white/40 shadow"
            style={{ backgroundColor: match.teamB.color }}
          >
            {match.teamB.badge}
          </div>
          <span className={`match-card-team-b-name text-xs sm:text-sm font-semibold truncate ${textPrimary}`}>
            {match.teamB.name}
          </span>
        </div>

        {/* Spacer for mobile — pushes heart right */}
        <div className="sm:hidden flex-shrink-0 flex-1 max-w-4" />

        {/* Time — visible sm+ in this row, hidden xs (shown in row 2) */}
        <div className={`match-card-time hidden sm:flex items-center gap-1 text-xs sm:text-sm flex-shrink-0 w-24 lg:w-28 ${textMeta}`}>
          <span>🕐</span><span className="whitespace-nowrap">{match.time}</span>
        </div>

        {/* Location — visible sm+ in this row */}
        <div className={`match-card-location hidden sm:flex items-center gap-1 text-xs sm:text-sm flex-shrink-0 w-20 lg:w-24 min-w-0 ${textMeta}`}>
          <span className="flex-shrink-0">📍</span>
          <span className="truncate">{match.location}</span>
        </div>

        {/* Heart — always red ❤️ on all screens */}
        <button
          data-component="match-card-favourite"
          onMouseEnter={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          className="match-card-favourite text-base sm:text-lg lg:text-xl flex-shrink-0 transition-transform hover:scale-125"
        >
          <span className="text-red-500">❤️</span>
        </button>

        {/* View Details label + arrow — sm+ in row 1 */}
        <div className="match-card-view-details hidden sm:flex items-center gap-1 flex-shrink-0 ml-1">
          <span className={`text-xs lg:text-sm font-semibold whitespace-nowrap ${textAction}`}>
            View Details
          </span>
          <span className={`text-sm font-bold transition-transform duration-300 ${arrowColor} ${hovered ? "translate-x-1" : ""}`}>
            →
          </span>
        </div>
      </div>

      {/* ── Row 2: Time + Location + View Details (xs only, always visible) ── */}
      <div className={`match-card-meta-row sm:hidden flex items-center gap-3 pb-3 border-t pt-2 ${
        hovered && !isDark ? "border-black/10" : "border-gray-100 dark:border-navy-600"
      }`}>
        <div className={`match-card-meta-time flex items-center gap-1 text-xs ${textMeta}`}>
          <span>🕐</span><span>{match.time}</span>
        </div>
        <div className={`match-card-meta-location flex items-center gap-1 text-xs ${textMeta}`}>
          <span>📍</span><span>{match.location}</span>
        </div>
        <div className="flex-1" />
        <span className={`match-card-meta-view text-xs font-semibold flex items-center gap-0.5 ${textAction}`}>
          View Details
          <span className={`text-xs font-bold transition-transform duration-300 ${arrowColor} ${hovered ? "translate-x-0.5" : ""}`}>→</span>
        </span>
      </div>

    </div>
  );
}
