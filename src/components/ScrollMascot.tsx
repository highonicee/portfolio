import { useEffect, useState } from "react";
import { Cat } from "lucide-react";

const ScrollMascot = () => {
  const [position, setPosition] = useState({ y: 0, rotation: 0 });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Calculate progress (0 to 1)
      const progress = scrollY / (documentHeight - windowHeight);
      
      // Move mascot down as user scrolls
      const newY = progress * (windowHeight * 0.7);
      
      // Rotate slightly based on scroll
      const rotation = Math.sin(progress * Math.PI * 4) * 15;
      
      setPosition({ y: newY, rotation });
      
      // Hide on very top
      setIsVisible(scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed right-8 top-20 z-50 transition-all duration-300 ${
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
      }`}
      style={{
        transform: `translateY(${position.y}px) rotate(${position.rotation}deg)`,
      }}
    >
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
        <div className="relative bg-gradient-to-br from-bakery-peach/90 to-bakery-cream/90 backdrop-blur-md p-4 rounded-full border-2 border-primary/30 shadow-lg">
          <Cat className="w-8 h-8 text-bakery-brown" />
        </div>
      </div>
    </div>
  );
};

export default ScrollMascot;
