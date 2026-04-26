import { latestMatches } from "../data/dummyData";
import MatchCard from "./MatchCard";

// Football / Home section colour palette
const FOOTBALL_GRADIENT = "linear-gradient(to right, #facc15, #fb923c, #f97316)";

export default function MatchList() {
  return (
    <div data-component="match-list" className="match-list-root w-full min-w-0 overflow-y-auto">

      {/* match-list-header */}
      <div className="match-list-header flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="match-list-title text-base font-bold text-gray-800 dark:text-white">Latest Matches</h3>
        <div className="match-list-filters flex items-center gap-2 sm:gap-3 flex-wrap">
          <span className="match-list-filter-label hidden sm:inline text-sm text-gray-500 dark:text-gray-400">Filter :</span>
          <select className="match-list-filter-sport bg-gray-100 dark:bg-navy-700 border border-gray-200 dark:border-navy-600 text-gray-600 dark:text-gray-300 text-xs sm:text-sm rounded-full px-2 sm:px-3 py-1 outline-none cursor-pointer transition-colors">
            <option>Football</option>
            <option>Basketball</option>
            <option>Tennis</option>
          </select>
          <select className="match-list-filter-location bg-gray-100 dark:bg-navy-700 border border-gray-200 dark:border-navy-600 text-gray-600 dark:text-gray-300 text-xs sm:text-sm rounded-full px-2 sm:px-3 py-1 outline-none cursor-pointer transition-colors">
            <option>Anywhere</option>
            <option>London</option>
            <option>Spain</option>
          </select>
          <button className="match-list-view-all text-xs sm:text-sm font-semibold text-gray-700 dark:text-white hover:text-yellow-600 dark:hover:text-gray-300 transition-colors whitespace-nowrap">
            View All
          </button>
        </div>
      </div>

      {/* match-list-cards */}
      <div className="match-list-cards w-full flex flex-col gap-2">
        {latestMatches.map((match, i) => (
          <div key={i} className="w-full min-w-0">
            <MatchCard match={match} hoverGradient={FOOTBALL_GRADIENT} />
          </div>
        ))}
      </div>
    </div>
  );
}
