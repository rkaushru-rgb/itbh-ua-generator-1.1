import { useEffect, useState } from 'react';

interface Star {
  id: number;
  top: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
}

export default function TwinklingStars() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const starCount = 120;
    const items = Array.from({ length: starCount }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2.5 + 1, // Star diameters between 1px and 3.5px
      duration: Math.random() * 3 + 2, // Twinkle speed between 2s and 5s
      delay: Math.random() * 4,
    }));
    setStars(items);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#03030d]">
      {/* Immersive deep space nebulas */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-950/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-purple-950/25 blur-[120px] pointer-events-none" />
      <div className="absolute top-[35%] left-[40%] w-[35%] h-[35%] rounded-full bg-violet-950/15 blur-[100px] pointer-events-none" />

      {/* Sparkling/twinkling stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-pulse"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: Math.random() * 0.7 + 0.3,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            boxShadow: star.size > 2 ? '0 0 8px 1px rgba(255, 255, 255, 0.8)' : 'none',
          }}
        />
      ))}
    </div>
  );
}
