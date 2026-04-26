import Banner from "../components/Banner";
import LeagueTable from "../components/LeagueTable";
import MatchList from "../components/MatchList";
import Trending from "../components/Trending";
import { liveMatch } from "../data/dummyData";

function LiveMatchCard() {
  return (
    <div>
      <div className="flex items-center justify-between px-3 py-2">
        <h3 className="text-sm font-bold text-gray-800 dark:text-white">Live Matches</h3>
        <div className="flex gap-2">
          <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white text-sm px-1 transition-colors">←</button>
          <button className="text-red-400 hover:text-red-500 text-sm px-1 transition-colors">→</button>
        </div>
      </div>

      <div className="mx-3 bg-gray-50 dark:bg-navy-700 rounded-xl p-4 transition-colors duration-300">
        <p className="text-center text-xs text-gray-400 mb-3">{liveMatch.league}</p>

        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center gap-1.5">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-gray-200 dark:border-navy-600"
              style={{ backgroundColor: liveMatch.teamA.color }}
            >
              {liveMatch.teamA.badge}
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-300">{liveMatch.teamA.name}</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="text-3xl font-black text-gray-800 dark:text-white">
              {liveMatch.scoreA}:{liveMatch.scoreB}
            </span>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse" />
              <span className="text-xs text-orange-400 font-medium">{liveMatch.time}</span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-gray-200 dark:border-navy-600"
              style={{ backgroundColor: liveMatch.teamB.color }}
            >
              {liveMatch.teamB.badge}
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-300">{liveMatch.teamB.name}</span>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          {liveMatch.odds.map((odd, i) => (
            <button
              key={i}
              className="flex-1 bg-white dark:bg-navy-800 hover:bg-gray-100 dark:hover:bg-navy-600 text-gray-700 dark:text-white text-sm font-semibold py-1.5 rounded-lg transition-colors border border-gray-200 dark:border-navy-600"
            >
              {odd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 overflow-y-auto min-w-0">

      {/* ── Left panel — lg+ only ── */}
      <div className="hidden lg:flex w-64 xl:w-72 flex-shrink-0 bg-white dark:bg-navy-900 border-r border-gray-200 dark:border-navy-700 overflow-y-auto flex-col gap-1 py-2 scrollbar-hide transition-colors duration-300">
        <LiveMatchCard />
        <div className="border-t border-gray-100 dark:border-navy-700 mx-3 my-1" />
        <LeagueTable />
        <div className="border-t border-gray-100 dark:border-navy-700 mx-3 my-1" />
        <Trending />
      </div>

      {/* ── Main panel ── */}
      <div className="flex-1 min-w-0 overflow-y-auto bg-gray-100 dark:bg-navy-900 p-3 sm:p-4 lg:p-5 flex flex-col gap-4 lg:gap-5 scrollbar-hide transition-colors duration-300">
        <Banner />
        <div className="w-full min-w-0 bg-white dark:bg-navy-800 rounded-2xl p-4 lg:p-5 overflow-y-auto transition-colors duration-300">
          <MatchList />
        </div>
      </div>
    </div>
  );
}
