// src/components/AnimatedStats.jsx
import { useState, useEffect, useRef } from "react";

const AnimatedStats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);

  const stats = [
    { number: 10000, suffix: "+", label: "Happy Customers", duration: 2000 },
    { number: 5000, suffix: "+", label: "Products", duration: 1500 },
    { number: 100, suffix: "+", label: "Brands", duration: 1800 },
    { number: 24, suffix: "/7", label: "Support", duration: 1000 },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

  return (
    <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
      <div className="container mx-auto px-4">
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`transform transition-all duration-1000 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 200}ms` : '0ms'
              }}
            >
              <StatCounter
                target={stat.number}
                suffix={stat.suffix}
                duration={stat.duration}
                isVisible={isVisible}
              />
              <p className="text-lg opacity-90 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StatCounter = ({ target, suffix, duration, isVisible }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setHasAnimated(true);
      let start = 0;
      const increment = target / (duration / 16); // 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isVisible, target, duration, hasAnimated]);

  return (
    <div className="text-4xl md:text-5xl font-bold">
      {count}
      {suffix}
    </div>
  );
};

export default AnimatedStats;