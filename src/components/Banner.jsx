const PLAYER_IMG = "/player-banner.webp";

export default function Banner() {
  return (
    <div
      data-component="banner"
      className="banner-root w-full min-w-0 relative flex flex-col sm:flex-row items-stretch rounded-2xl 
        bg-gradient-to-r from-yellow-400 via-yellow-300 to-amber-400
        dark:from-[#1a2640] dark:via-[#1e2d48] dark:to-[#1a2640]
        transition-colors duration-300"
    >
      {/* banner-dark-arc */}
      <div
        className="banner-dark-arc absolute right-0 top-0 h-full w-2/5 opacity-0 dark:opacity-30 rounded-l-full transition-opacity duration-300 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at right center, #2e4570 0%, transparent 65%)" }}
      />

      {/* banner-player-image */}
      <div className="banner-player-image relative z-10 w-full h-48 sm:h-auto sm:w-40 md:w-48 lg:w-56 xl:w-64 flex-shrink-0 ">
        <img
          data-component="banner-player-img"
          src={PLAYER_IMG}
          alt="FC Barcelona vs Real Madrid"
          className="banner-player-img h-full w-full object-cover object-top sm:object-center"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.style.background = "linear-gradient(135deg,#1e3a5f,#0f172a)";
          }}
        />
      </div>

      {/* banner-match-info */}
      <div className="banner-match-info z-10 flex-1 py-5 px-4 sm:py-6 sm:px-5 lg:py-8 lg:px-6">
        <h1 className="banner-title-team-a text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 dark:text-white tracking-wide leading-tight drop-shadow-sm">
          BARCELONA
        </h1>
        <h1 className="banner-title-team-b text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-gray-900 dark:text-white tracking-wide leading-tight mt-1 drop-shadow-sm">
          REAL MADRID
        </h1>

        {/* banner-vs-badges */}
        <div className="banner-vs-badges flex items-center gap-3 mt-3 sm:mt-4">
          <div className="banner-badge-team-a w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-red-700 flex items-center justify-center text-white text-xs font-bold shadow border-2 border-black/10 dark:border-white/20">
            FC
          </div>
          <span className="banner-vs-label text-gray-600 dark:text-gray-400 text-sm font-bold">VS</span>
          <div className="banner-badge-team-b w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-500 flex items-center justify-center text-white text-xs font-bold shadow border-2 border-black/10 dark:border-white/20">
            RM
          </div>
        </div>

        {/* banner-meta */}
        <div className="banner-meta flex items-center gap-4 mt-2 sm:mt-3">
          <div className="banner-meta-time flex items-center gap-1.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300 font-medium">
            <span className="banner-meta-time-icon">🕐</span>
            <span className="banner-meta-time-value">5:00 PM</span>
          </div>
          <div className="banner-meta-location flex items-center gap-1.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300 font-medium">
            <span className="banner-meta-location-icon">📍</span>
            <span className="banner-meta-location-value">Spain</span>
          </div>
        </div>
      </div>

      {/* banner-promo-card */}
      <div className="banner-promo-card z-10 flex-shrink-0 flex items-center justify-center px-4 sm:px-0 sm:mr-5 lg:mr-8 pb-4 sm:pb-0">
        <div className="banner-promo-card-inner rounded-2xl px-5 sm:px-6 lg:px-7 py-4 sm:py-5 shadow-xl w-full sm:w-auto
          bg-gray-900/85 dark:bg-navy-700 dark:border dark:border-navy-500">
          <p className="banner-promo-title-1 text-white text-base sm:text-lg lg:text-xl font-black leading-tight text-center">Up To $50</p>
          <p className="banner-promo-title-2 text-white text-base sm:text-lg lg:text-xl font-black leading-tight text-center">Free Matched</p>
          <button className="banner-promo-btn mt-3 sm:mt-4 w-full inline-flex items-center justify-center gap-2
            bg-yellow-400 dark:bg-white text-gray-900 font-bold text-sm
            px-5 py-2 sm:py-2.5 rounded-full hover:opacity-90 active:scale-95
            transition-all duration-200 shadow-md">
            Join Now <span className="banner-promo-btn-arrow text-base">›</span>
          </button>
        </div>
      </div>
    </div>
  );
}
