import { trendingMatch } from "../data/dummyData";

export default function Trending() {
  return (
    <div>
      <div className="flex items-center justify-between px-3 py-2">
        <h3 className="text-sm font-bold text-gray-800 dark:text-white">Trending Now</h3>
        <div className="flex gap-2">
          <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white text-sm px-1 transition-colors">←</button>
          <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white text-sm px-1 transition-colors">→</button>
        </div>
      </div>

      <div className="mx-3 bg-gray-50 dark:bg-navy-700 rounded-xl p-4 transition-colors duration-300">
        <p className="text-center text-xs text-gray-400 mb-3">{trendingMatch.league}</p>

        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center gap-1">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-gray-200 dark:border-navy-600"
              style={{ backgroundColor: trendingMatch.teamA.color }}
            >
              {trendingMatch.teamA.badge}
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-300">{trendingMatch.teamA.name}</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl font-black text-gray-800 dark:text-white">
              {trendingMatch.scoreA}:{trendingMatch.scoreB}
            </span>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-orange-400 rounded-full" />
              <span className="text-xs text-orange-400 font-medium">{trendingMatch.time}</span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-gray-200 dark:border-navy-600"
              style={{ backgroundColor: trendingMatch.teamB.color }}
            >
              {trendingMatch.teamB.badge}
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-300">{trendingMatch.teamB.name}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
