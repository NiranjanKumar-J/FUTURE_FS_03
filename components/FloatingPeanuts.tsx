"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Generate 30 peanuts for a dense rain effect
const peanuts = Array.from({ length: 30 }).map((_, i) => ({
  id: i,
  left: Math.random() * 100, // Random horizontal position (0-100%)
  scale: Math.random() * 0.4 + 0.3, // Random size (Smaller looks better for rain)
  rotation: Math.random() * 360, // Initial rotation
  duration: Math.random() * 5 + 3, // Fall speed (3s to 8s) - Fast & Slow mix
  delay: Math.random() * 5, // Random delay so they don't start together
}));

export default function FloatingPeanuts() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      {peanuts.map((peanut) => (
        <div
          key={peanut.id}
          className="absolute top-0 animate-fall opacity-80"
          style={{
            left: `${peanut.left}%`,
            width: '50px', // Base size container
            height: '50px',
            animationDuration: `${peanut.duration}s`,
            animationDelay: `-${peanut.delay}s`,
            transform: `scale(${peanut.scale})`, // Apply random scale
          }}
        >
          <Image
            src="/floating-peanut1.png" // Ensure this image is in 'public' folder
            alt="Falling Peanut"
            width={50}
            height={50}
            className="object-contain drop-shadow-md"
          />
        </div>
      ))}
    </div>
  );
}