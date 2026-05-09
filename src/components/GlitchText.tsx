"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface GlitchTextProps {
  text: string;
  intensity?: "low" | "medium" | "high";
  className?: string;
  active?: boolean;
}

export default function GlitchText({ text, intensity = "low", className = "", active = false }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (!active) return;
    
    const glitchInterval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), Math.random() * 200 + 50);
    }, Math.random() * 5000 + 2000); // Random glitch every 2-7s

    return () => clearInterval(glitchInterval);
  }, [active]);

  const xOffset = intensity === "high" ? 4 : intensity === "medium" ? 2 : 1;

  if (!active || !isGlitching) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`relative inline-block ${className}`}>
      <motion.span
        initial={{ x: 0 }}
        animate={{ x: [-xOffset, xOffset, -xOffset, 0] }}
        transition={{ duration: 0.2 }}
        className="absolute top-0 left-0 text-veil-red opacity-70 mix-blend-screen"
      >
        {text}
      </motion.span>
      <motion.span
        initial={{ x: 0 }}
        animate={{ x: [xOffset, -xOffset, xOffset, 0] }}
        transition={{ duration: 0.2 }}
        className="absolute top-0 left-0 text-veil-green opacity-70 mix-blend-screen"
      >
        {text}
      </motion.span>
      <span className="relative opacity-80">{text}</span>
    </span>
  );
}
