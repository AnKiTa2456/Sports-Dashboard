const sportIcons = [
  { icon: "⊞", label: "dashboard" },
  { icon: "👥", label: "players" },
  { icon: "📊", label: "stats" },
  { icon: "⚽", label: "football" },
  { icon: "🏏", label: "cricket" },
  { icon: "🏈", label: "american-football" },
  { icon: "🏸", label: "badminton" },
  { icon: "🏓", label: "table-tennis" },
  { icon: "⚾", label: "baseball" },
  { icon: "🎾", label: "tennis" },
  { icon: "🏀", label: "basketball" },
];

export default function Sidebar({ activeSport, onSportChange }) {
  return (
    <div
      data-component="sidebar"
      className="sidebar-root hidden md:flex w-16 bg-[#0e1525] flex-col items-center py-4 h-full overflow-y-auto scrollbar-hide flex-shrink-0"
    >
      {/* sidebar-hamburger */}
      <button className="sidebar-hamburger text-gray-400 hover:text-white mb-6 text-xl leading-none">☰</button>

      {/* sidebar-nav */}
      <div className="sidebar-nav flex flex-col items-center gap-0.5 flex-1">
        {sportIcons.map((item) => {
          const isActive = activeSport === item.label;
          return (
            <div
              key={item.label}
              data-sport={item.label}
              onClick={() => onSportChange(item.label)}
              className={`sidebar-nav-item sidebar-nav-item--${item.label} relative w-full flex justify-center py-2.5 cursor-pointer group`}
              title={item.label}
            >
              {/* sidebar-nav-item-active-bar */}
              {isActive && (
                <span className="sidebar-active-bar absolute left-0 top-1/2 -translate-y-1/2 w-1 h-7 bg-red-500 rounded-r-full" />
              )}
              {/* sidebar-nav-item-icon */}
              <span className={`sidebar-nav-icon text-xl transition-all
                ${isActive ? "sidebar-nav-icon--active text-white" : "sidebar-nav-icon--inactive text-gray-500 group-hover:text-gray-300"}`}
              >
                {item.icon}
              </span>
            </div>
          );
        })}
      </div>

      {/* sidebar-add-btn */}
      <button className="sidebar-add-btn w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900 font-bold text-xl hover:bg-yellow-300 transition-colors shadow-lg mt-4">
        +
      </button>
    </div>
  );
}
