const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="group">
      <div className="bg-white/10 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 hover:shadow-3xl hover:border-white/30 transition-all duration-500 hover:-translate-y-1">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl shadow-lg flex items-center justify-center shrink-0">
            <span className="text-xl">🔍</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Quick Search</h3>
            <p className="text-sm text-gray-300">Type to filter products instantly</p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products... (laptop, shoes, mug...)"
            className="w-full pl-14 pr-6 py-5 text-lg bg-white/20 border-2 border-white/30 rounded-2xl focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-400 text-white shadow-xl hover:shadow-2xl backdrop-blur-xl"
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-blue-400 group-hover:scale-110 transition-transform duration-300">
            🔎
          </div>
        </div>

        {/* Search Info */}
        {searchTerm && (
          <div className="mt-4 p-3 bg-blue-500/20 border border-blue-500/30 rounded-2xl backdrop-blur-xl">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-blue-200 font-medium">Live filtering:</span>
              <span className="bg-blue-400/20 px-3 py-1 rounded-full text-xs font-bold text-blue-200 border border-blue-400/30">
                "{searchTerm}"
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
