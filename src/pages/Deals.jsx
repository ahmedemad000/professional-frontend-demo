// src/pages/Deals.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Deals = ({ products }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [dealProducts, setDealProducts] = useState([]);

  // Stable discount calculation
  const calculateStableDeals = (products) => {
    return products.map(product => {
      const productId = product._id || product.name;
      const seed = Array.from(productId).reduce((acc, char) => acc + char.charCodeAt(0), 0);
      
      const rating = product.rating || 0;
      const stock = product.stock || 0;
      
      let discount = 0;
      let isFeatured = false;
      let isFlashSale = false;
      
      if (rating > 4.2) {
        isFeatured = true;
        discount = 15 + (seed % 30);
      }
      
      if (stock > 0 && stock < 10) {
        isFlashSale = true;
        const flashDiscount = 20 + (seed % 40);
        discount = Math.max(discount, flashDiscount);
      }
      
      const dealCategories = ['Electronics', 'Clothing', 'Home'];
      if (dealCategories.includes(product.category)) {
        const categoryDiscount = 10 + (seed % 25);
        discount = Math.max(discount, categoryDiscount);
      }
      
      if (discount === 0 && (seed % 3) === 0) {
        discount = 5 + (seed % 20);
      }
      
      discount = Math.min(discount, 80);
      
      const originalPrice = discount > 0 ? 
        (product.price / (1 - discount/100)).toFixed(2) : 
        product.price;
      
      const dealPrice = discount > 0 ? 
        (product.price * (1 - discount/100)).toFixed(2) : 
        product.price;

      return {
        ...product,
        discount,
        originalPrice: parseFloat(originalPrice),
        isFeatured,
        isFlashSale,
        dealPrice: parseFloat(dealPrice),
        hasDeal: discount > 0
      };
    }).filter(product => product.discount > 0);
  };

  useEffect(() => {
    if (products.length > 0) {
      const calculatedDeals = calculateStableDeals(products);
      setDealProducts(calculatedDeals);
    }
  }, [products]);

  const tabs = [
    { id: 'all', name: 'All Deals', icon: '🔥', count: dealProducts.length },
    { id: 'featured', name: 'Featured', icon: '⭐', count: dealProducts.filter(p => p.isFeatured).length },
    { id: 'flash', name: 'Flash Sale', icon: '⚡', count: dealProducts.filter(p => p.isFlashSale).length },
    { id: 'ending', name: 'Ending Soon', icon: '⏰', count: dealProducts.filter(p => p.discount > 30).length }
  ];

  const filteredDeals = dealProducts.filter(deal => {
    switch (activeTab) {
      case 'featured':
        return deal.isFeatured;
      case 'flash':
        return deal.isFlashSale;
      case 'ending':
        return deal.discount > 30;
      default:
        return true;
    }
  });

  // Countdown timer for flash sale
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      
      const difference = endOfDay - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleShopAllDeals = () => {
    navigate('/shop', { state: { showDeals: true } });
  };

  const handleViewCategory = (category) => {
    navigate('/shop', { state: { category } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-orange-200 rounded-full px-6 py-3 mb-6 shadow-lg">
            <div className="w-2 h-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-orange-700">Limited Time Offers</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Hot{" "}
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Deals
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't miss out on these incredible offers! Limited time discounts on premium products.
          </p>
        </div>

        {/* Quick Category Links */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-200 shadow-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">Shop Deals by Category</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {['Electronics', 'Clothing', 'Home', 'Sports', 'Books'].map(category => (
              <button
                key={category}
                onClick={() => handleViewCategory(category)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-2xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg font-medium"
              >
                {category} Deals
              </button>
            ))}
          </div>
        </div>

        {/* Flash Sale Banner */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 text-white mb-12 relative overflow-hidden shadow-2xl">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
                  <span className="text-lg">⚡</span>
                  <span className="font-semibold">FLASH SALE</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Mega Discounts Ending Soon!
                </h2>
                <p className="text-orange-100 text-lg max-w-2xl">
                  Up to 60% off on selected items. These prices won't last long!
                </p>
                
                {/* View All Deals Button */}
                <button
                  onClick={handleShopAllDeals}
                  className="mt-6 bg-white text-orange-600 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center gap-3"
                >
                  <span>🛍️</span>
                  Shop All Deals
                  <span>→</span>
                </button>
              </div>

              {/* Countdown Timer */}
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                <p className="text-orange-100 text-sm mb-4 text-center">Sale Ends In:</p>
                <div className="flex gap-4">
                  {[
                    { value: timeLeft.hours, label: 'Hours' },
                    { value: timeLeft.minutes, label: 'Minutes' },
                    { value: timeLeft.seconds, label: 'Seconds' }
                  ].map((time, index) => (
                    <div key={index} className="text-center">
                      <div className="bg-white text-orange-600 rounded-xl w-16 h-16 flex items-center justify-center text-2xl font-bold shadow-lg">
                        {time.value.toString().padStart(2, '0')}
                      </div>
                      <p className="text-orange-100 text-xs mt-2">{time.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deal Categories Tabs */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-200 shadow-xl p-6 mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                <span className="font-semibold">{tab.name}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-300 text-gray-700'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Featured Deal Banner */}
        {activeTab === 'all' && (
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white mb-8 relative overflow-hidden shadow-2xl">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
                  <span className="text-lg">🎯</span>
                  <span className="font-semibold">DEAL OF THE DAY</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Extra 20% Off Sitewide!
                </h2>
                <p className="text-purple-100 text-lg mb-6">
                  Use code: <span className="font-mono font-bold bg-white/20 px-3 py-1 rounded-lg">ELITE20</span>
                </p>
                <button
                  onClick={handleShopAllDeals}
                  className="bg-white text-purple-600 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  Shop Now 🚀
                </button>
              </div>
              <div className="text-6xl lg:text-8xl opacity-20">
                🎁
              </div>
            </div>
          </div>
        )}

        {/* Deals Grid */}
        {filteredDeals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {filteredDeals.map((product) => (
              <div key={product._id} className="relative transform transition-all duration-500 hover:scale-105">
                <ProductCard product={product} showDealInfo={true} />
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16 bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-200 shadow-lg">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No deals found</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              {activeTab === 'all' 
                ? "Check back later for amazing deals!" 
                : `No ${tabs.find(t => t.id === activeTab)?.name.toLowerCase()} available at the moment.`
              }
            </p>
            <button
              onClick={() => setActiveTab('all')}
              className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-2xl hover:from-orange-700 hover:to-red-700 transform hover:scale-105 transition-all duration-300 shadow-lg font-semibold"
            >
              View All Deals
            </button>
          </div>
        )}

        {/* Newsletter CTA */}
        <div className="bg-gradient-to-r from-gray-900 to-purple-900 rounded-3xl p-12 text-white text-center relative overflow-hidden mt-12">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Never Miss a Deal!
            </h2>
            <p className="text-gray-300 text-xl mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter and be the first to know about exclusive offers, 
              flash sales, and member-only discounts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
                Subscribe 🎯
              </button>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              Unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Deals;