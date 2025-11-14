// src/components/ProductCard.jsx
import { Link } from 'react-router-dom';
import { useState } from 'react';

const ProductCard = ({ product, viewMode = 'grid', showDealInfo = false }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Mock deal calculation for demo
  const getDealInfo = () => {
    const rating = product.rating || 0;
    const stock = product.stock || 0;
    
    let discount = 0;
    let isFeatured = false;
    let isFlashSale = false;

    if (rating > 4.2) {
      isFeatured = true;
      discount = 15 + (product._id.charCodeAt(0) % 30);
    }
    
    if (stock > 0 && stock < 10) {
      isFlashSale = true;
      discount = Math.max(discount, 20 + (product._id.charCodeAt(0) % 40));
    }
    
    discount = Math.min(discount, 80);
    
    const originalPrice = discount > 0 ? 
      (product.price / (1 - discount/100)).toFixed(2) : 
      product.price;
    
    const dealPrice = discount > 0 ? 
      (product.price * (1 - discount/100)).toFixed(2) : 
      product.price;

    return {
      discount,
      originalPrice,
      dealPrice,
      isFeatured,
      isFlashSale,
      hasDeal: discount > 0
    };
  };

  const dealInfo = getDealInfo();
  const displayPrice = showDealInfo && dealInfo.hasDeal ? dealInfo.dealPrice : product.price;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Mock cart functionality
    alert(`Added ${product.name} to cart!`);
  };

  const imageUrl = product.images && product.images.length > 0 ? product.images[0] : null;
  const stockCount = product.stock || 0;
  const ratingValue = product.rating || 0;

  if (viewMode === 'list') {
    return (
      <>
        <div className="flex gap-6 w-full">
          {/* Product Image */}
          <Link to={`/product/${product._id}`} className="flex-shrink-0">
            <div className="w-32 h-32 bg-gray-200 rounded-2xl flex items-center justify-center overflow-hidden">
              {imageUrl ? (
                <img 
                  src={imageUrl} 
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              ) : (
                <span className="text-gray-500">No Image</span>
              )}
            </div>
          </Link>
          
          {/* Product Info */}
          <div className="flex-grow">
            <Link to={`/product/${product._id}`}>
              <h3 className="text-xl font-semibold mb-2 hover:text-indigo-600 transition-colors">
                {product.name}
              </h3>
            </Link>
            
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {product.description}
            </p>
            
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-4">
                {/* Price */}
                <div className="flex items-center gap-2">
                  {dealInfo.hasDeal && showDealInfo ? (
                    <>
                      <span className="text-2xl font-bold text-red-600">
                        ${typeof displayPrice === 'number' ? displayPrice.toFixed(2) : displayPrice}
                      </span>
                      <span className="text-lg text-gray-500 line-through">
                        ${typeof dealInfo.originalPrice === 'number' ? dealInfo.originalPrice.toFixed(2) : dealInfo.originalPrice}
                      </span>
                      <span className="text-sm bg-red-500 text-white px-2 py-1 rounded-full">
                        -{dealInfo.discount}%
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-bold text-indigo-600">
                      ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                    </span>
                  )}
                </div>

                {/* Rating */}
                <div className="flex items-center">
                  <span className="text-yellow-500">⭐</span>
                  <span className="text-sm text-gray-600 ml-1">
                    {ratingValue > 0 ? ratingValue.toFixed(1) : 'No ratings'}
                  </span>
                </div>
              </div>

              {/* Stock */}
              <span className={`text-sm font-medium ${
                stockCount > 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {stockCount > 0 ? `${stockCount} in stock` : 'Out of stock'}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <Link 
                to={`/product/${product._id}`}
                className="flex-1 text-center py-3 px-4 bg-gray-200 text-gray-700 rounded-2xl hover:bg-gray-300 transition-colors font-medium"
              >
                View Details
              </Link>
              <button
                onClick={handleAddToCart}
                disabled={stockCount === 0}
                className={`flex-1 py-3 px-4 rounded-2xl font-medium transition-colors ${
                  stockCount > 0
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                    : 'bg-gray-400 text-white cursor-not-allowed'
                }`}
              >
                {stockCount > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>

            {/* Deal Badges */}
            {showDealInfo && dealInfo.hasDeal && (
              <div className="flex gap-2 mt-3">
                {dealInfo.isFlashSale && (
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    ⚡ Flash Sale
                  </span>
                )}
                {dealInfo.isFeatured && (
                  <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    ⭐ Featured
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  // Grid View
  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        {/* Product Image with Deal Badges */}
        <div className="relative">
          <Link to={`/product/${product._id}`}>
            <div className="h-48 bg-gray-200 flex items-center justify-center overflow-hidden relative">
              {imageUrl ? (
                <img 
                  src={imageUrl} 
                  alt={product.name}
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              ) : (
                <span className="text-gray-500">No Image Available</span>
              )}
            </div>
          </Link>

          {/* Deal Badges */}
          {showDealInfo && dealInfo.hasDeal && (
            <>
              {/* Discount Badge */}
              <div className="absolute top-3 left-3">
                <div className="bg-red-500 text-white px-3 py-2 rounded-2xl font-bold text-sm shadow-lg">
                  -{dealInfo.discount}% OFF
                </div>
              </div>

              {/* Flash Sale Badge */}
              {dealInfo.isFlashSale && (
                <div className="absolute top-3 right-3">
                  <div className="bg-orange-500 text-white px-3 py-2 rounded-2xl font-bold text-sm shadow-lg">
                    ⚡ FLASH
                  </div>
                </div>
              )}

              {/* Featured Badge */}
              {dealInfo.isFeatured && (
                <div className="absolute top-14 left-3">
                  <div className="bg-purple-500 text-white px-3 py-2 rounded-2xl font-bold text-sm shadow-lg">
                    ⭐ FEATURED
                  </div>
                </div>
              )}
            </>
          )}
        </div>
        
        {/* Product Info */}
        <div className="p-4 flex-grow flex flex-col">
          <Link to={`/product/${product._id}`}>
            <h3 className="text-lg font-semibold mb-2 hover:text-indigo-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-2 flex-grow">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between mb-3">
            {/* Price */}
            <div className="flex items-center gap-2">
              {dealInfo.hasDeal && showDealInfo ? (
                <>
                  <span className="text-xl font-bold text-red-600">
                    ${typeof displayPrice === 'number' ? displayPrice.toFixed(2) : displayPrice}
                  </span>
                  <span className="text-sm text-gray-500 line-through">
                    ${typeof dealInfo.originalPrice === 'number' ? dealInfo.originalPrice.toFixed(2) : dealInfo.originalPrice}
                  </span>
                </>
              ) : (
                <span className="text-xl font-bold text-indigo-600">
                  ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                </span>
              )}
            </div>
            
            {/* Rating */}
            <div className="flex items-center">
              <span className="text-yellow-500">⭐</span>
              <span className="text-sm text-gray-600 ml-1">
                {ratingValue > 0 ? ratingValue.toFixed(1) : 'No ratings'}
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
            <span className="capitalize">{product.category}</span>
            <span className={stockCount > 0 ? 'text-green-600' : 'text-red-600'}>
              {stockCount > 0 ? `${stockCount} in stock` : 'Out of stock'}
            </span>
          </div>
          
          {/* Action Buttons */}
          <div className="flex space-x-2 mt-auto">
            <Link 
              to={`/product/${product._id}`}
              className="flex-1 text-center py-2 px-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors text-sm font-medium"
            >
              Details
            </Link>
            <button
              onClick={handleAddToCart}
              disabled={stockCount === 0}
              className={`flex-1 py-2 px-3 rounded-xl font-medium transition-colors text-sm ${
                stockCount > 0
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                  : 'bg-gray-400 text-white cursor-not-allowed'
              }`}
            >
              {stockCount > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;