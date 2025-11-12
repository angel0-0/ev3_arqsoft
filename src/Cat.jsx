import React from "react";
import { motion } from "framer-motion";

export default function Cat({ mood, color }) {
  const catColors = {
    beige: "#FFD4B8",
    gray: "#C8C8C8",
    black: "#222",
    white: "#F8F8F8"
  };

  const eyeColor = color === "black" ? "#FFA500" : "#000";

  const face = {
    happy: "ʘ‿ʘ",
    neutral: "◕‿◕",
    sad: "ಥ‿ಥ"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center mt-4"
    >
      <div
        className="w-32 h-32 rounded-full flex items-center justify-center text-5xl"
        style={{ background: catColors[color], color: eyeColor }}
      >
        {face[mood]}
      </div>
    </motion.div>
  );
}
