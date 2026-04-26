const tabs = ["Live Match", "Scorecard", "Commentary", "Players", "My Matches"];

function ToggleSwitch({ isDark, onToggle }) {
  return (
    <button
      data-component="theme-toggle"
      onClick={onToggle}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className={`theme-toggle-btn relative flex items-center w-14 h-7 rounded-full flex-shrink-0 transition-colors duration-300
        ${isDark ? "bg-navy-600 border border-navy-500" : "bg-amber-200 border border-amber-300"}`}
    >
      <span className={`theme-toggle-sun absolute left-1.5 text-xs transition-opacity duration-300 ${isDark ? "opacity-30" : "opacity-100"}`}>☀️</span>
      <span className={`theme-toggle-moon absolute right-1.5 text-xs transition-opacity duration-300 ${isDark ? "opacity-100" : "opacity-30"}`}>🌙</span>
      <span className={`theme-toggle-knob absolute w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${isDark ? "translate-x-7" : "translate-x-1"}`} />
    </button>
  );
}

export default function Header({ isDark, toggleTheme }) {
  return (
    <div
      data-component="header"
      className="header-root bg-white dark:bg-navy-900 border-b border-gray-200 dark:border-navy-700 flex items-center justify-between px-3 sm:px-4 lg:px-6 h-14 flex-shrink-0 transition-colors duration-300 gap-2 min-w-0"
    >
      {/* header-logo */}
      <div className="header-logo flex items-center gap-2 flex-shrink-0 mr-2 sm:mr-3">
        <div className="header-logo-icon w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 via-orange-500 to-red-500 flex items-center justify-center text-base shadow-lg flex-shrink-0">
          🏆
        </div>
        <span className="header-logo-text hidden sm:block text-sm font-black tracking-wide text-gray-900 dark:text-white whitespace-nowrap">
          SPORT<span className="text-orange-500">ZONE</span>
        </span>
      </div>

      {/* header-tabs */}
      <nav className="header-tabs flex items-center gap-3 sm:gap-4 lg:gap-6 overflow-x-auto scrollbar-hide flex-shrink min-w-0">
        {tabs.map((tab) => (
          <button
            key={tab}
            data-tab={tab.toLowerCase().replace(/ /g, "-")}
            className={`header-tab text-xs sm:text-sm font-medium transition-colors whitespace-nowrap
              ${tab === "Live Match"
                ? "header-tab-active text-gray-900 dark:text-white"
                : "header-tab-inactive text-gray-400 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
              }`}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* header-controls */}
      <div className="header-controls flex items-center gap-2 sm:gap-3 lg:gap-4 flex-shrink-0">

        {/* header-search-bar — lg+ */}
        <div className="header-search-bar hidden lg:flex items-center gap-2 bg-gray-100 dark:bg-navy-700 border border-gray-200 dark:border-navy-600 rounded-full px-4 py-2 w-48 xl:w-64 transition-colors duration-300">
          <input
            placeholder="Search Matches, Players..."
            className="header-search-input bg-transparent text-sm text-gray-600 dark:text-gray-300 outline-none flex-1 placeholder-gray-400 dark:placeholder-gray-500 min-w-0"
          />
          <span className="header-search-icon text-gray-400 text-sm flex-shrink-0">🔍</span>
        </div>

        {/* header-search-icon-mobile — below lg */}
        <button className="header-search-icon-mobile lg:hidden text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors text-base sm:text-lg">🔍</button>

        {/* header-notification-icons */}
        <div className="header-notification-icons hidden sm:flex items-center gap-2 sm:gap-3">
          <button className="header-bell text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors text-base sm:text-lg">🔔</button>
          <button className="header-mail text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors text-base sm:text-lg">✉️</button>
          <button className="header-wishlist text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors text-base sm:text-lg">♡</button>
        </div>

        {/* header-theme-toggle */}
        <div className="header-theme-toggle">
          <ToggleSwitch isDark={isDark} onToggle={toggleTheme} />
        </div>

        {/* header-user-avatar */}
        <div className="header-user-avatar flex items-center gap-1.5 sm:gap-2 cursor-pointer flex-shrink-0">
          <div className="header-user-avatar-circle w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-600 flex items-center justify-center text-white text-xs sm:text-sm font-bold border-2 border-gray-200 dark:border-navy-600 flex-shrink-0">
            J
          </div>
          <span className="header-user-name hidden md:block text-sm font-medium text-gray-800 dark:text-white transition-colors">Jane Doe</span>
          <span className="header-user-chevron hidden md:block text-gray-400 text-xs">▼</span>
        </div>
      </div>
    </div>
  );
}
