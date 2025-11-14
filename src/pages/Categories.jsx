// src/pages/Categories.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Categories = ({ products }) => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [featuredProducts, setFeaturedProducts] = useState([]);

  const categories = [
    {
      id: 'Electronics',
      name: 'Electronics',
      description: 'Latest gadgets, smartphones, laptops, and tech accessories',
      icon: '📱',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      count: 0
    },
    {
      id: 'Clothing',
      name: 'Clothing',
      description: 'Fashionable apparel for men, women, and children',
      icon: '👕',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      count: 0
    },
    {
      id: 'Books',
      name: 'Books',
      description: 'Bestsellers, novels, educational, and professional books',
      icon: '📚',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      count: 0
    },
    {
      id: 'Home',
      name: 'Home & Garden',
      description: 'Furniture, decor, kitchenware, and gardening supplies',
      icon: '🏠',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      count: 0
    },
    {
      id: 'Sports',
      name: 'Sports & Outdoors',
      description: 'Fitness equipment, outdoor gear, and sporting goods',
      icon: '⚽',
      color: 'from-teal-500 to-green-500',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-200',
      count: 0
    },
    {
      id: 'Beauty',
      name: 'Beauty & Health',
      description: 'Skincare, makeup, wellness, and personal care products',
      icon: '💄',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
      borderColor: 'border-pink-200',
      count: 0
    },
    {
      id: 'Toys',
      name: 'Toys & Games',
      description: 'Educational toys, video games, and family entertainment',
      icon: '🎮',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      count: 0
    },
    {
      id: 'Other',
      name: 'Other',
      description: 'Miscellaneous products and unique finds',
      icon: '📦',
      color: 'from-gray-500 to-slate-500',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200',
      count: 0
    }
  ];

  useEffect(() => {
    // Get featured products for the selected category
    if (products.length > 0 && selectedCategory !== 'All') {
      setFeaturedProducts(products.filter(product => product.category === selectedCategory).slice(0, 4));
    } else {
      setFeaturedProducts([]);
    }
  }, [products, selectedCategory]);

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  const handleViewAll = () => {
    navigate('/shop', { 
      state: { 
        category: selectedCategory
      } 
    });
  };

  const handleViewDeals = () => {
    navigate('/deals');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full px-6 py-3 mb-6 shadow-lg">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-gray-700">Browse Collections</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Explore Our{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Categories
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover amazing products across various categories. Find exactly what you're looking for with our carefully curated collections.
          </p>

          {/* Quick Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <button
              onClick={handleViewDeals}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-2xl hover:from-orange-600 hover:to-red-600 transform hover:scale-105 transition-all duration-300 shadow-lg font-semibold flex items-center gap-3"
            >
              <span>🔥</span>
              View Hot Deals
              <span>→</span>
            </button>
            <Link
              to="/shop"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg font-semibold flex items-center gap-3"
            >
              <span>🛍️</span>
              Browse All Products
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={`bg-white/80 backdrop-blur-sm rounded-3xl border-2 ${
                selectedCategory === category.id 
                  ? 'border-purple-300 shadow-2xl scale-105' 
                  : `${category.borderColor} shadow-lg hover:shadow-xl`
              } p-6 cursor-pointer transform transition-all duration-500 hover:scale-105 group`}
            >
              {/* Category Icon */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <span className="text-2xl text-white">{category.icon}</span>
              </div>

              {/* Category Info */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-800 transition-colors duration-300">
                {category.name}
              </h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {category.description}
              </p>

              {/* Product Count */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {products.filter(p => p.category === category.id).length}+ Products
                </span>
                <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-white text-sm">→</span>
                </div>
              </div>

              {/* Active Indicator */}
              {selectedCategory === category.id && (
                <div className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full animate-pulse"></div>
              )}
            </div>
          ))}
        </div>

        {/* Featured Products Section */}
        {selectedCategory !== 'All' && featuredProducts.length > 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-200 shadow-xl p-8 mb-12">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Featured in{' '}
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {categories.find(cat => cat.id === selectedCategory)?.name}
                  </span>
                </h2>
                <p className="text-gray-600">
                  Check out these popular products from this category
                </p>
              </div>
              <button
                onClick={handleViewAll}
                className="mt-4 lg:mt-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg font-semibold flex items-center gap-3"
              >
                <span>View All</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </button>
            </div>

            {/* Featured Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* All Categories CTA */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-white text-center relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              Explore our complete product catalog with thousands of items across all categories. 
              Find exactly what you need with our advanced search and filtering options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop"
                className="bg-white text-purple-600 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl"
              >
                🛍️ Browse All Products
              </Link>
              <button 
                onClick={handleViewDeals}
                className="border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-purple-600 transform hover:scale-105 transition-all duration-300"
              >
                🔥 View Hot Deals
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;