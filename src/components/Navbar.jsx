// src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Mock data for demo
  const totalItems = 3; // Mock cart items count
  const isAuthenticated = false; // Mock authentication state

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate('/shop');
      setSearchTerm('');
      setIsSearchOpen(false);
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        {/* Main Navbar Row */}
        <div className="flex justify-between items-center py-4">
          {/* Logo - Always visible */}
          <Link 
            to="/" 
            className="flex items-center gap-3 group flex-shrink-0"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-lg">ES</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-purple-600 bg-clip-text text-transparent">
                EliteShop
              </h1>
              <p className="text-xs text-gray-500 -mt-1">Premium Shopping</p>
            </div>
          </Link>

          {/* Desktop Navigation - Hidden on mobile */}
          <div className="hidden lg:flex items-center space-x-8 mx-8">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-all duration-300 hover:scale-105 relative group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/shop" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-all duration-300 hover:scale-105 relative group"
            >
              Shop
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/categories" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-all duration-300 hover:scale-105 relative group"
            >
              Categories
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              to="/deals" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-all duration-300 hover:scale-105 relative group"
            >
              Deals
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Desktop Search Bar - Hidden on mobile */}
          <div className="hidden md:block flex-1 max-w-md mx-4 lg:mx-8">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search for products, brands..."
                  className="w-full px-6 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 placeholder-gray-500 text-sm lg:text-base"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-2 rounded-xl hover:scale-110 transition-all duration-300 shadow-lg"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </form>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            {/* Mobile Search Button - Visible only on mobile */}
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="md:hidden p-3 bg-gray-50 rounded-2xl hover:bg-purple-50 transition-all duration-300"
            >
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Cart - Always visible */}
            <Link 
              to="/cart" 
              className="relative p-3 bg-gray-50 rounded-2xl hover:bg-purple-50 transition-all duration-300 group"
            >
              <div className="flex items-center">
                <svg className="w-5 h-5 lg:w-6 lg:h-6 text-gray-700 group-hover:text-purple-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full h-5 w-5 lg:h-6 lg:w-6 flex items-center justify-center font-bold shadow-lg animate-pulse text-[10px] lg:text-xs">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </div>
            </Link>

            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center space-x-4">
                {/* User Profile - Hidden on mobile */}
                <div className="hidden lg:flex items-center space-x-3 bg-gray-50 rounded-2xl px-4 py-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    U
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700">Hello, User</p>
                    <p className="text-xs text-gray-500">Welcome back!</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-4">
                <Link 
                  to="/login" 
                  className="text-gray-700 hover:text-purple-600 font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2 px-3 py-2 lg:px-4 lg:py-2 rounded-2xl hover:bg-gray-50 text-sm lg:text-base"
                >
                  <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  <span className="hidden lg:inline">Login</span>
                </Link>
                <Link 
                  to="/register" 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 lg:px-6 lg:py-3 rounded-2xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg font-medium flex items-center gap-2 text-sm lg:text-base"
                >
                  <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                  <span className="hidden lg:inline">Sign Up</span>
                  <span className="lg:hidden">Join</span>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-3 bg-gray-50 rounded-2xl hover:bg-purple-50 transition-all duration-300"
            >
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar - Shows when search button clicked */}
        {isSearchOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for products, brands..."
                className="w-full px-6 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-base"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-2 rounded-xl"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-md rounded-2xl border border-gray-200 shadow-xl p-6 mt-4 animate-fade-in">
            <div className="space-y-4">
              {/* Navigation Links */}
              <Link 
                to="/" 
                className="block text-gray-700 hover:text-purple-600 font-medium py-3 transition-all duration-300 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                🏠 Home
              </Link>
              <Link 
                to="/shop" 
                className="block text-gray-700 hover:text-purple-600 font-medium py-3 transition-all duration-300 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                🛍️ Shop
              </Link>
              <Link 
                to="/categories" 
                className="block text-gray-700 hover:text-purple-600 font-medium py-3 transition-all duration-300 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                📂 Categories
              </Link>
              <Link 
                to="/deals" 
                className="block text-gray-700 hover:text-purple-600 font-medium py-3 transition-all duration-300 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                💰 Deals
              </Link>

              {/* Mobile Auth Section */}
              {!isAuthenticated && (
                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <Link 
                    to="/login" 
                    className="block w-full text-center bg-gray-100 text-gray-700 font-medium py-3 rounded-2xl hover:bg-gray-200 transition-all duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    🔐 Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="block w-full text-center bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium py-3 rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    ✨ Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;