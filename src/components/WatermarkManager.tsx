import { useEffect, useState } from 'react';

interface FloatingText {
  id: string;
  text: string;
  top: number; // percentage
  left: number; // percentage
  delay: number; // seconds
  scale: number;
  opacity: number;
}

export default function WatermarkManager() {
  const [items, setItems] = useState<FloatingText[]>([]);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    // Generate 12-13 random instances across the screen
    const count = Math.floor(Math.random() * 2) + 12; // 12 or 13 items
    const newItems: FloatingText[] = Array.from({ length: count }).map((_, idx) => {
      // Avoid borders to stay in view
      const top = Math.random() * 80 + 10;
      const left = Math.random() * 80 + 10;
      const delay = Math.random() * 2; // Randomize start fade transition
      const scale = Math.random() * 0.35 + 0.75; // Random scale size between 0.75 and 1.1
      const opacity = Math.random() * 0.08 + 0.04; // Keep it subtle and professional as a background element
      
      return {
        id: `wt-${cycle}-${idx}`,
        text: "IT TECH BROTHERS HUB",
        top,
        left,
        delay,
        scale,
        opacity,
      };
    });

    setItems(newItems);

    // Re-trigger every 11 seconds (10/12 seconds range)
    const interval = setInterval(() => {
      setCycle((prev) => prev + 1);
    }, 11000);

    return () => clearInterval(interval);
  }, [cycle]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute font-sans font-black tracking-widest text-[#7c3aed] uppercase whitespace-nowrap select-none transition-all ease-in-out duration-[3000] animate-[watermarkPulse_9s_ease-in-out_infinite]"
          style={{
            top: `${item.top}%`,
            left: `${item.left}%`,
            transform: `translate(-50%, -50%) scale(${item.scale})`,
            opacity: item.opacity,
            animationDelay: `${item.delay}s`,
            textShadow: '0 0 12px rgba(124, 58, 237, 0.45)',
          }}
        >
          {item.text}
        </div>
      ))}
      <style>{`
        @keyframes watermarkPulse {
          0% {
            opacity: 0;
            transform: translate(-50%, -50%) translateY(10px) scale(0.9);
            filter: blur(2px);
          }
          15%, 85% {
            opacity: var(--tw-watermark-opacity, 0.12);
            transform: translate(-50%, -50%) translateY(0px) scale(1);
            filter: blur(0px);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) translateY(-10px) scale(0.95);
            filter: blur(3px);
          }
        }
      `}</style>
    </div>
  );
}
