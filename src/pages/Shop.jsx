// src/pages/Shop.jsx
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Shop = ({ products }) => {
  const location = useLocation();
  
  const [localFilters, setLocalFilters] = useState({
    search: '',
    category: 'All',
    minPrice: '',
    maxPrice: '',
    sort: 'newest'
  });

  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Categories from your Product model
  const categories = ['All', 'Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Other'];
  
  // Sort options
  const sortOptions = [
    { value: 'newest', label: 'Newest First', icon: '🆕' },
    { value: 'oldest', label: 'Oldest First', icon: '📅' },
    { value: 'price-low', label: 'Price: Low to High', icon: '⬆️' },
    { value: 'price-high', label: 'Price: High to Low', icon: '⬇️' },
    { value: 'rating', label: 'Highest Rated', icon: '⭐' }
  ];

  const handleFilterChange = (key, value) => {
    setLocalFilters(prev => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    setIsFilterOpen(false);
  };

  const clearFilters = () => {
    const clearedFilters = {
      search: '',
      category: 'All',
      minPrice: '',
      maxPrice: '',
      sort: 'newest'
    };
    setLocalFilters(clearedFilters);
  };

  // Simple filtering for demo
  const filteredProducts = products.filter(product => {
    if (localFilters.category !== 'All' && product.category !== localFilters.category) {
      return false;
    }
    if (localFilters.search && !product.name.toLowerCase().includes(localFilters.search.toLowerCase())) {
      return false;
    }
    if (localFilters.minPrice && product.price < parseFloat(localFilters.minPrice)) {
      return false;
    }
    if (localFilters.maxPrice && product.price > parseFloat(localFilters.maxPrice)) {
      return false;
    }
    return true;
  });

  // Simple sorting for demo
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (localFilters.sort) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'oldest':
        return a._id.localeCompare(b._id);
      default: // newest
        return b._id.localeCompare(a._id);
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full px-6 py-3 mb-6 shadow-lg">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-gray-700">
              {location.state?.showDeals ? 'Hot Deals' : 'Premium Collection'}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            {location.state?.showDeals ? 'Exclusive ' : 'Discover Our '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {location.state?.showDeals ? 'Deals' : 'Collection'}
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {location.state?.showDeals 
              ? 'Limited time offers and special discounts on premium products' 
              : 'Explore our carefully curated selection of premium products designed to elevate your lifestyle'
            }
          </p>
        </div>

        {/* Results Header */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-200 shadow-lg p-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <p className="text-gray-700 font-medium">
                Showing <span className="text-purple-600 font-bold">
                  {sortedProducts.length}
                </span> of{" "}
                <span className="text-purple-600 font-bold">{products.length}</span> products
              </p>
              {localFilters.search && (
                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                  Search: "{localFilters.search}"
                </span>
              )}
            </div>
            
            {/* View Toggle */}
            <div className="flex items-center gap-4">
              <div className="flex bg-gray-100 rounded-2xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-xl transition-all duration-300 ${
                    viewMode === 'grid'
                      ? 'bg-white shadow-lg text-purple-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  ⬜⬜
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-xl transition-all duration-300 ${
                    viewMode === 'list'
                      ? 'bg-white shadow-lg text-purple-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  📄
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {sortedProducts.length > 0 ? (
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' 
              : 'space-y-6'
          } mb-8`}>
            {sortedProducts.map((product) => (
              <div 
                key={product._id} 
                className={`transform transition-all duration-500 hover:scale-105 ${
                  viewMode === 'list' ? 'flex gap-6 bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-200 shadow-lg p-6' : ''
                }`}
              >
                <ProductCard 
                  product={product} 
                  viewMode={viewMode}
                  showDealInfo={location.state?.showDeals}
                />
              </div>
            ))}
          </div>
        ) : (
          /* No Products Found */
          <div className="text-center py-16 bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-200 shadow-lg">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              We couldn't find any products matching your criteria. Try adjusting your filters or search terms.
            </p>
            <button
              onClick={clearFilters}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg font-semibold"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;