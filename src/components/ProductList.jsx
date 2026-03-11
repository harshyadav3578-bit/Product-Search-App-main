const ProductList = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className="bg-white/5 backdrop-blur-3xl p-20 rounded-3xl shadow-2xl border border-white/10 text-center">
        <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-gray-500/20 to-gray-700/20 rounded-3xl flex items-center justify-center backdrop-blur-xl border-2 border-white/10">
          <span className="text-5xl opacity-75">🔍</span>
        </div>
        <h3 className="text-4xl font-black text-white mb-4 bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text">
          No Products Found
        </h3>
        <div className="max-w-md mx-auto space-y-2 text-gray-400 text-lg">
          <p>Try different search terms or categories</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-8">
      {products.map((product) => (
        <div
          key={product.id}
          className="group relative bg-white/10 backdrop-blur-3xl rounded-3xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl hover:border-white/30 hover:-translate-y-4 hover:rotate-1 transition-all duration-700 overflow-hidden"
        >
          {/* 3D Card Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -skew-x-12 -translate-x-40 group-hover:translate-x-40 transition-transform duration-[1200ms] -z-10" />
          
          {/* Category Badge */}
          <div className="absolute top-6 right-6">
            <span className={`px-4 py-2 rounded-full text-xs font-bold backdrop-blur-xl border ${
              product.category === 'Electronics'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white border-blue-500/30'
                : product.category === 'Clothing'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-emerald-500/30'
                : 'bg-gradient-to-r from-orange-500 to-red-600 text-white border-orange-500/30'
            }`}>
              {product.category}
            </span>
          </div>

          {/* Product Image */}
          <div className="w-full h-48 mb-8 bg-gradient-to-br from-gray-100/50 to-gray-200/50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 backdrop-blur-xl border border-white/20">
            <span className="text-6xl opacity-75 drop-shadow-2xl">📦</span>
          </div>

          {/* Product Name */}
          <h3 className="text-3xl font-black text-white mb-6 group-hover:text-blue-300 transition-all duration-300 leading-tight">
            {product.name}
          </h3>

          {/* 🔥 FIXED PRICE SECTION - Slides up & fades out on hover */}
          <div className="relative z-10 transition-all duration-500 group-hover:-translate-y-20 group-hover:opacity-0">
            <div className="text-4xl font-black bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600 bg-clip-text text-transparent drop-shadow-2xl">
              ₹{product.price.toLocaleString()}
            </div>
            <p className="text-lg text-gray-400 font-medium">Inclusive of all taxes</p>
          </div>

          {/* 🔥 BUTTONS - Higher z-index, perfect timing */}
          <div className="absolute bottom-6 left-8 right-8 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-200">
            <div className="flex gap-3">
              <button className="flex-1 bg-white/20 backdrop-blur-xl py-3 px-6 rounded-2xl border border-white/30 hover:bg-white/30 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 font-semibold text-white backdrop-blur-2xl">
                Quick View
              </button>
              <button className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 py-3 px-6 rounded-2xl font-semibold text-white shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-300">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
