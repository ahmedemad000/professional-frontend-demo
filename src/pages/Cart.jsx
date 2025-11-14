// src/pages/Cart.jsx
import { Link } from "react-router-dom";

const Cart = () => {
  // Mock cart data for demo
  const mockCartItems = [
    {
      _id: "1",
      name: "Premium Wireless Headphones",
      price: 299.99,
      quantity: 1,
      images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"],
      description: "High-quality wireless headphones with noise cancellation"
    },
    {
      _id: "2", 
      name: "Designer Running Shoes",
      price: 129.99,
      quantity: 2,
      images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"],
      description: "Comfortable and stylish running shoes"
    }
  ];

  const totalItems = mockCartItems.reduce((sum, item) => sum + item.quantity, 0);
  const total = mockCartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingCost = total > 50 ? 0 : 10;
  const finalTotal = total + shippingCost;

  if (mockCartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-16">
            <div className="text-gray-400 text-6xl mb-4">🛒</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Your Cart is Empty
            </h1>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added any items to your cart yet. Start
              shopping to find amazing products!
            </p>
            <Link to="/shop" className="btn-primary text-lg px-8 py-3">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
            <p className="text-gray-600 mt-2">
              {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {mockCartItems.map((item) => (
                <div
                  key={item._id}
                  className="border-b border-gray-200 last:border-b-0"
                >
                  <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    {/* Product Image */}
                    <div className="flex-shrink-0 w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                      {item.images && item.images.length > 0 ? (
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          No Image
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-grow">
                      <Link
                        to={`/product/${item._id}`}
                        className="text-lg font-semibold text-gray-900 hover:text-indigo-600 mb-1 block"
                      >
                        {item.name}
                      </Link>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-1">
                        {item.description}
                      </p>
                      <p className="text-lg font-bold text-indigo-600">
                        ${item.price}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center border border-gray-300 rounded">
                        <span className="px-4 py-1 border-l border-r border-gray-300 min-w-12 text-center">
                          {item.quantity}
                        </span>
                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="mt-6">
              <Link
                to="/shop"
                className="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>
                    {shippingCost === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `$${shippingCost.toFixed(2)}`
                    )}
                  </span>
                </div>

                {shippingCost > 0 && (
                  <div className="text-sm text-green-600 bg-green-50 p-2 rounded">
                    Add ${(50 - total).toFixed(2)} more for FREE shipping!
                  </div>
                )}

                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <div className="space-y-3">
                <Link
                  to="/checkout"
                  className="block w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold text-center"
                >
                  Proceed to Checkout
                </Link>
                <p className="text-xs text-gray-500 text-center">
                  Secure checkout with multiple payment options
                </p>
              </div>

              {/* Security Badges */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex justify-center space-x-6 text-gray-400">
                  <div className="text-center">
                    <div className="text-2xl mb-1">🔒</div>
                    <p className="text-xs">Secure Payment</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-1">🚚</div>
                    <p className="text-xs">Fast Delivery</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-1">↩️</div>
                    <p className="text-xs">Easy Returns</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;