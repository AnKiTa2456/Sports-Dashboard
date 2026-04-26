import { premierLeague, laLiga } from "../data/dummyData";

function LeagueSection({ league }) {
  return (
    <div>
      <div className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-navy-700 rounded-lg transition-colors">
        <div className="flex items-center gap-2">
          <span className="text-base">{league.flag}</span>
          <span className="text-sm font-semibold text-gray-800 dark:text-white">{league.name}</span>
          <span className="text-xs text-gray-400">{league.country}</span>
        </div>
        <span className="text-gray-400 text-sm">›</span>
      </div>

      <div className="px-3 pb-2">
        <div className="grid grid-cols-6 text-xs text-gray-400 font-medium mb-1 px-1">
          <span className="col-span-2">Team</span>
          <span className="text-center">D</span>
          <span className="text-center">L</span>
          <span className="text-center">Ga</span>
          <span className="text-center">Pts</span>
        </div>

        {league.teams.map((team, i) => (
          <div
            key={i}
            className="grid grid-cols-6 items-center py-1 px-1 rounded hover:bg-gray-50 dark:hover:bg-navy-700 transition-colors"
          >
            <div className="col-span-2 flex items-center gap-1.5">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: team.color }}
              >
                <span className="text-white font-bold" style={{ fontSize: "6px" }}>{team.badge}</span>
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-300 truncate">{team.name}</span>
            </div>
            <span className="text-center text-xs text-gray-500 dark:text-gray-400">{team.d}</span>
            <span className="text-center text-xs text-gray-500 dark:text-gray-400">{team.l}</span>
            <span className="text-center text-xs text-gray-500 dark:text-gray-400">{team.ga}</span>
            <span className="text-center text-xs font-semibold text-gray-800 dark:text-white">{team.pts}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LeagueTable() {
  return (
    <div className="flex flex-col gap-1">
      <LeagueSection league={premierLeague} />
      <div className="border-t border-gray-100 dark:border-navy-700 mx-3 my-1" />
      <LeagueSection league={laLiga} />
    </div>
  );
}
