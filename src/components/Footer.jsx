// src/components/Footer.jsx
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">ES</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                    EliteShop
                  </h3>
                  <p className="text-sm text-gray-300 -mt-1">Premium Shopping Experience</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Your premier destination for quality products, exceptional service, and unforgettable shopping experiences. We're committed to bringing you the best.
              </p>
              <div className="flex space-x-4">
                {['twitter', 'facebook', 'instagram', 'linkedin'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center hover:bg-purple-600 hover:border-purple-400 transform hover:scale-110 transition-all duration-300 group"
                  >
                    <span className="text-white group-hover:scale-110 transition-transform duration-300">
                      {social === 'twitter' ? '🐦' : 
                       social === 'facebook' ? '📘' : 
                       social === 'instagram' ? '📸' : '💼'}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[
                  { name: 'Home', path: '/', emoji: '🏠' },
                  { name: 'Shop', path: '/shop', emoji: '🛍️' },
                  { name: 'New Arrivals', path: '/new', emoji: '🆕' },
                  { name: 'Best Sellers', path: '/bestsellers', emoji: '🔥' },
                  { name: 'Sale', path: '/sale', emoji: '💰' }
                ].map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.path}
                      className="flex items-center gap-3 text-gray-400 hover:text-white transition-all duration-300 group"
                    >
                      <span className="group-hover:scale-110 transition-transform duration-300">
                        {link.emoji}
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        {link.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="text-lg font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Support
              </h4>
              <ul className="space-y-3">
                {[
                  { name: 'Contact Us', path: '/contact', emoji: '📞' },
                  { name: 'Shipping Info', path: '/shipping', emoji: '🚚' },
                  { name: 'Returns', path: '/returns', emoji: '↩️' },
                  { name: 'Size Guide', path: '/size-guide', emoji: '📏' },
                  { name: 'FAQ', path: '/faq', emoji: '❓' }
                ].map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.path}
                      className="flex items-center gap-3 text-gray-400 hover:text-white transition-all duration-300 group"
                    >
                      <span className="group-hover:scale-110 transition-transform duration-300">
                        {link.emoji}
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        {link.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div>
              <h4 className="text-lg font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Stay Connected
              </h4>
              
              {/* Contact Info */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-gray-400 group hover:text-white transition-colors duration-300">
                  <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-sm">📧</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">support@eliteshop.com</p>
                    <p className="text-xs text-gray-500">We reply within 24h</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-gray-400 group hover:text-white transition-colors duration-300">
                  <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-sm">📞</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">+1 (555) 123-ELITE</p>
                    <p className="text-xs text-gray-500">Mon-Fri, 9AM-6PM</p>
                  </div>
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
                <p className="text-sm font-medium mb-3">Get Exclusive Deals</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 bg-white/5 border border-white/20 rounded-xl px-3 py-2 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 text-sm font-medium">
                    Join
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-6 text-sm text-gray-400">
                <span>&copy; 2024 EliteShop. All rights reserved.</span>
                <div className="flex items-center gap-4">
                  <Link to="/privacy" className="hover:text-white transition-colors duration-300">
                    Privacy Policy
                  </Link>
                  <Link to="/terms" className="hover:text-white transition-colors duration-300">
                    Terms of Service
                  </Link>
                  <Link to="/cookies" className="hover:text-white transition-colors duration-300">
                    Cookies
                  </Link>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span>Secure Payment:</span>
                <div className="flex gap-2">
                  {['💳', '🔒', '🛡️', '💰'].map((icon, index) => (
                    <span key={index} className="hover:scale-110 transition-transform duration-300">
                      {icon}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;