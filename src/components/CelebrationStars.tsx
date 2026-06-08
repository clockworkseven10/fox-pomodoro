"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface CelebrationStarsProps {
  active: boolean;
  onComplete: () => void;
}

interface Star {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
}

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.8,
    duration: 1.8 + Math.random() * 1.2,
    size: 16 + Math.floor(Math.random() * 12),
  }));
}

export function CelebrationStars({ active, onComplete }: CelebrationStarsProps) {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    if (!active) {
      setStars([]);
      return;
    }

    setStars(generateStars(18));
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [active, onComplete]);

  if (!active || stars.length === 0) return null;

  return (
    <div className="celebration-overlay" aria-hidden>
      {stars.map((star) => (
        <div
          key={star.id}
          className="falling-star"
          style={{
            left: `${star.left}%`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
            width: star.size,
            height: star.size,
          }}
        >
          <Image
            src="/images/star_01.png"
            alt=""
            width={star.size}
            height={star.size}
            className="star-sprite"
          />
        </div>
      ))}
    </div>
  );
}
