"use client";

import { motion, AnimatePresence } from "framer-motion";

interface SymbolEvolverProps {
  depthScore: number;
}

export default function SymbolEvolver({ depthScore }: SymbolEvolverProps) {
  let symbol = "▲";
  let size = "text-xl";
  let opacity = "opacity-50";

  if (depthScore >= 4 && depthScore < 7) {
    symbol = "◬";
    size = "text-2xl";
    opacity = "opacity-70";
  } else if (depthScore >= 7) {
    symbol = "۞";
    size = "text-3xl";
    opacity = "opacity-90";
  }

  return (
    <div className="flex items-center justify-center w-12 h-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={symbol}
          initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 1.5, rotate: 90 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className={`${size} ${opacity} text-veil-white crt-effect`}
        >
          {symbol}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
