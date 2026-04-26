import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Home from "./pages/Home";
import CricketPanel from "./components/CricketPanel";
import SportPanel from "./components/SportPanel";
import { sportsData } from "./data/sportsData";

const primaryNav = [
  { icon: "🏠", label: "home",              name: "Home" },
  { icon: "⚽", label: "football",          name: "Football" },
  { icon: "🏏", label: "cricket",           name: "Cricket" },
  { icon: "🏀", label: "basketball",        name: "Basketball" },
  { icon: "⋯",  label: "__more__",          name: "More" },
];

const allSports = [
  { icon: "🏠", label: "home",              name: "Home" },
  { icon: "⚽", label: "football",          name: "Football" },
  { icon: "🏏", label: "cricket",           name: "Cricket" },
  { icon: "🏀", label: "basketball",        name: "Basketball" },
  { icon: "🎾", label: "tennis",            name: "Tennis" },
  { icon: "🏈", label: "american-football", name: "American Football" },
  { icon: "🏸", label: "badminton",         name: "Badminton" },
  { icon: "🏓", label: "table-tennis",      name: "Table Tennis" },
  { icon: "⚾", label: "baseball",          name: "Baseball" },
];

function MobileNav({ activeSport, onSportChange }) {
  const [showMore, setShowMore] = useState(false);

  function handleSelect(label) {
    if (label === "__more__") {
      setShowMore((v) => !v);
      return;
    }
    onSportChange(label);
    setShowMore(false);
  }

  return (
    <>
      {/* More drawer overlay */}
      {showMore && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/40"
          onClick={() => setShowMore(false)}
        />
      )}

      {/* More drawer */}
      {showMore && (
        <div className="md:hidden fixed bottom-16 left-0 right-0 z-50 bg-white dark:bg-navy-900 border-t border-gray-200 dark:border-navy-700 rounded-t-2xl shadow-2xl transition-colors duration-300 px-4 py-4">
          <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
            All Sports
          </p>
          <div className="grid grid-cols-4 gap-3">
            {allSports.map((item) => {
              const isActive = activeSport === item.label ||
                (item.label === "football" && activeSport === "football") ||
                (item.label === "home" && activeSport === "home");
              return (
                <button
                  key={item.label}
                  onClick={() => handleSelect(item.label)}
                  className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all
                    ${isActive
                      ? "bg-yellow-400/20 dark:bg-navy-700"
                      : "hover:bg-gray-100 dark:hover:bg-navy-800"
                    }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className={`text-xs font-medium text-center leading-tight
                    ${isActive ? "text-yellow-600 dark:text-yellow-400" : "text-gray-500 dark:text-gray-400"}`}>
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom nav bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-navy-900 border-t border-gray-200 dark:border-navy-700 flex items-center justify-around px-2 py-1.5 transition-colors duration-300">
        {primaryNav.map((item) => {
          const isActive = item.label === "__more__"
            ? showMore
            : activeSport === item.label;
          return (
            <button
              key={item.label}
              onClick={() => handleSelect(item.label)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all min-w-0
                ${isActive
                  ? "bg-yellow-400/20 dark:bg-navy-700"
                  : "hover:bg-gray-100 dark:hover:bg-navy-800"
                }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className={`text-xs font-medium ${isActive ? "text-yellow-600 dark:text-yellow-400" : "text-gray-400 dark:text-gray-500"}`}>
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeSport, setActiveSport] = useState("football");

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) html.classList.add("dark");
    else html.classList.remove("dark");
  }, [isDark]);

  function renderPanel() {
    if (activeSport === "cricket") return <CricketPanel />;
    if (sportsData[activeSport]) return <SportPanel sport={sportsData[activeSport]} />;
    return <Home />;
  }

  return (
    <div className="flex h-screen overflow-y-auto bg-gray-100 dark:bg-navy-900 transition-colors duration-300">
      <Sidebar activeSport={activeSport} onSportChange={setActiveSport} />
      <div className="flex-1 flex flex-col overflow-y-auto min-w-0">
        <Header isDark={isDark} toggleTheme={() => setIsDark((d) => !d)} />
        <div className="flex-1 overflow-y-auto pb-16 md:pb-0 min-w-0">
          {renderPanel()}
        </div>
      </div>
      <MobileNav activeSport={activeSport} onSportChange={setActiveSport} />
    </div>
  );
}

export default App;
