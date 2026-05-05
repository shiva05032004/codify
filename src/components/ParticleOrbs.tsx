import React, { useMemo } from "react";

const ORB_CONFIG = [
  { size: 700, x: -8, y: -10, color: "rgba(124, 58, 237, 0.13)", delay: "0s", duration: "12s" },
  { size: 500, x: 78, y: 55, color: "rgba(236, 72, 153, 0.10)", delay: "4s", duration: "15s" },
  { size: 350, x: 35, y: 85, color: "rgba(6, 182, 212, 0.09)", delay: "7s", duration: "10s" },
  { size: 280, x: 90, y: 5,  color: "rgba(167, 139, 250, 0.11)", delay: "2s", duration: "13s" },
  { size: 220, x: 52, y: 42, color: "rgba(236, 72, 153, 0.08)", delay: "5s", duration: "9s" },
  { size: 160, x: 18, y: 62, color: "rgba(34, 211, 238, 0.10)", delay: "1s", duration: "8s" },
];

export default function ParticleOrbs() {
  const particles = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: (i * 37 + 11) % 100,
        y: (i * 53 + 7) % 100,
        size: (i % 3) * 0.8 + 0.6,
        delay: `${(i * 0.23) % 7}s`,
        duration: `${(i % 4) + 5}s`,
        opacity: ((i % 5) * 0.06 + 0.08).toFixed(2),
      })),
    []
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Large blurred glow orbs */}
      {ORB_CONFIG.map((orb, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            transform: "translate(-50%, -50%)",
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(50px)",
            animation: `floatOrb ${orb.duration} ease-in-out infinite`,
            animationDelay: orb.delay,
          }}
        />
      ))}

      {/* Tiny star particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: p.opacity,
            animation: `floatOrb ${p.duration} ease-in-out infinite`,
            animationDelay: p.delay,
          }}
        />
      ))}

      {/* Subtle grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(124,58,237,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,58,237,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(4,4,14,0.7) 100%)",
        }}
      />
    </div>
  );
}
