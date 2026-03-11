import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductList from './components/ProductList';

function App() {
  const [products] = useState([
    { id: 1, name: 'Laptop', category: 'Electronics', price: 60000 },
    { id: 2, name: 'Headphones', category: 'Electronics', price: 2000 },
    { id: 3, name: 'T-shirt', category: 'Clothing', price: 800 },
    { id: 4, name: 'Shoes', category: 'Clothing', price: 2500 },
    { id: 5, name: 'Coffee Mug', category: 'Home', price: 300 }
  ]);

  const [filteredProducts, setFilteredProducts] = useState(products);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const results = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
    setFilteredProducts(results);
  }, [searchTerm, selectedCategory, products]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 overflow-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 py-12 px-6 lg:px-12">
        {/* JIRA Header */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-2xl flex items-center justify-center animate-pulse">
              <span className="text-2xl">🔍</span>
            </div>
            <div>
              <h1 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent tracking-tight">
                Product Hub
              </h1>
              <p className="text-xl text-gray-300 mt-2 font-medium tracking-wide">Advanced search & filtering powered by AI</p>
            </div>
          </div>
          
          {/* Stats Bar */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 flex items-center gap-8">
            <div className="text-center">
              <div className="text-3xl font-black text-white">{products.length}</div>
              <div className="text-sm text-gray-300 uppercase tracking-wider">Total Products</div>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="text-center">
              <div className="text-3xl font-black text-blue-400">{filteredProducts.length}</div>
              <div className="text-sm text-gray-300 uppercase tracking-wider">Filtered Results</div>
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8">
          {/* Controls - JIRA Sidebar Style */}
          <div className="lg:col-span-4 space-y-6">
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
            <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-8">
            <ProductList products={filteredProducts} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
