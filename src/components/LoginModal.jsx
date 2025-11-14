// src/components/LoginModal.jsx
const LoginModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Login Required</h2>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ✕
          </button>
        </div>
        
        <p className="text-gray-600 mb-6">
          You need to be logged in to add items to your cart. Please login or create an account to continue shopping.
        </p>
        
        <div className="flex space-x-3">
          <button
            onClick={() => window.location.href = '/login'}
            className="flex-1 bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
          >
            Login
          </button>
          <button
            onClick={() => window.location.href = '/register'}
            className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;