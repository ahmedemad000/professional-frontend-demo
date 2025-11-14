// src/components/FeatureCards.jsx
import { useState } from "react";

const FeatureCards = () => {
  const [activeCard, setActiveCard] = useState(null);

  const features = [
    {
      icon: "⚡",
      title: "Lightning Fast Delivery",
      description:
        "Get your orders delivered in record time with our optimized logistics network",
      stats: "1-2 Days Delivery",
      gradient: "from-blue-500 to-cyan-500",
      delay: "0",
    },
    {
      icon: "🛡️",
      title: "Secure Shopping",
      description:
        "Bank-level encryption and secure payment processing for worry-free shopping",
      stats: "100% Secure",
      gradient: "from-green-500 to-emerald-500",
      delay: "100",
    },
    {
      icon: "💎",
      title: "Premium Quality",
      description:
        "Curated selection of high-quality products with rigorous quality checks",
      stats: "Quality Assured",
      gradient: "from-purple-500 to-pink-500",
      delay: "200",
    },
    {
      icon: "🎯",
      title: "Smart Recommendations",
      description:
        "AI-powered suggestions tailored to your style and preferences",
      stats: "Personalized",
      gradient: "from-orange-500 to-red-500",
      delay: "300",
    },
    {
      icon: "🌱",
      title: "Eco-Friendly",
      description:
        "Sustainable packaging and environmentally conscious business practices",
      stats: "Eco Conscious",
      gradient: "from-teal-500 to-green-500",
      delay: "400",
    },
    {
      icon: "👑",
      title: "VIP Treatment",
      description:
        "Exclusive deals, early access, and premium customer support for all members",
      stats: "VIP Benefits",
      gradient: "from-yellow-500 to-orange-500",
      delay: "500",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-400 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full px-6 py-3 mb-6 shadow-lg">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-gray-700">
              Why We're Different
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Experience The{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Difference
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're not just another e-commerce store. We're your partner in
            discovering products that inspire, delight, and make life better.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-100 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 cursor-pointer ${
                activeCard === index ? "scale-105 shadow-2xl" : ""
              }`}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              style={{
                animationDelay: `${feature.delay}ms`,
              }}
            >
              {/* Animated Border */}
              <div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}
              >
                <div className="absolute inset-0 rounded-3xl bg-white/80 backdrop-blur-sm m-1"></div>
              </div>

              {/* Icon Container */}
              <div
                className={`relative mb-6 w-20 h-20 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-lg`}
              >
                <span className="text-white text-3xl">{feature.icon}</span>

                {/* Icon Glow */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-30 blur-md transition-opacity duration-500`}
                ></div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors duration-300">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed mb-4 group-hover:text-gray-700 transition-colors duration-300">
                {feature.description}
              </p>

              {/* Stats Badge */}
              <div
                className={`inline-flex items-center gap-2 bg-gradient-to-r ${feature.gradient} text-white px-4 py-2 rounded-full text-sm font-semibold transform group-hover:scale-105 transition-transform duration-300`}
              >
                <span>✨</span>
                {feature.stats}
              </div>

              {/* Hover Effect Line */}
              <div
                className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r ${feature.gradient} group-hover:w-3/4 transition-all duration-500 rounded-full`}
              ></div>

              {/* Floating Elements */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-bounce"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-slate-900 to-purple-900 rounded-3xl p-12 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Experience Premium Shopping?
              </h3>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Join thousands of satisfied customers who trust us for quality,
                speed, and exceptional service.
              </p>
              <button className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl">
                🛍️ Start Your Journey
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
