const categories = ['All', 'Electronics', 'Clothing', 'Home'];

const CategoryFilter = ({ selectedCategory, onCategoryChange }) => {
  return (
    <div className="group">
      <div className="bg-white/10 backdrop-blur-3xl p-8 rounded-3xl shadow-2xl border border-white/20 hover:shadow-3xl hover:border-white/30 transition-all duration-500 hover:-translate-y-1">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl shadow-lg flex items-center justify-center shrink-0">
            <span className="text-xl">🎯</span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Categories</h3>
            <p className="text-sm text-gray-300">Click to filter</p>
          </div>
        </div>

        {/* Filter Buttons - JIRA Status Style */}
        <div className="space-y-3">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`group/button w-full p-5 rounded-2xl border-2 transition-all duration-300 flex items-center justify-between hover:scale-[1.02] hover:shadow-2xl ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 border-emerald-500 shadow-emerald-500/25 shadow-2xl translate-y-[-2px]'
                    : 'bg-white/10 border-white/20 hover:border-white/40 hover:bg-white/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-full shadow-lg ${
                      isActive ? 'bg-white shadow-emerald-500/50' : 'bg-white/50'
                    }`}
                  />
                  <span className="font-semibold text-left text-white">{category}</span>
                </div>
                {isActive && (
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Filter Badge */}
        {selectedCategory !== 'All' && (
          <div className="mt-6 p-4 bg-emerald-500/20 border-2 border-emerald-500/40 rounded-2xl backdrop-blur-xl">
            <div className="flex items-center gap-2 text-sm text-emerald-200">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              Active Filter: <span className="font-bold px-2 py-1 bg-emerald-400/20 rounded-full">{selectedCategory}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryFilter;
