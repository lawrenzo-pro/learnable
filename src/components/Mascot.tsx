import { motion } from "motion/react";

interface MascotProps {
  state: "idle" | "flying" | "celebrate" | "flappy";
  className?: string;
}

export function Mascot({ state, className = "" }: MascotProps) {
  // A simple SVG of a brain with a cape
  const BrainMascot = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xl" overflow="visible">
      {/* Cape */}
      <motion.path
        d="M 30 50 Q 10 70 20 95 Q 40 85 50 90 Q 60 85 80 95 Q 90 70 70 50 Z"
        fill="#ff4b4b"
        animate={
          state === "flying" || state === "flappy"
            ? { d: ["M 30 50 Q 5 70 15 95 Q 40 80 50 90 Q 60 80 85 95 Q 95 70 70 50 Z", "M 30 50 Q 15 75 25 100 Q 40 90 50 95 Q 60 90 75 100 Q 85 75 70 50 Z"] }
            : { d: "M 30 50 Q 10 70 20 95 Q 40 85 50 90 Q 60 85 80 95 Q 90 70 70 50 Z" }
        }
        transition={{ repeat: Infinity, duration: 0.5, ease: "easeInOut", repeatType: "reverse" }}
      />
      
      {/* Brain Base */}
      <path d="M 25 45 C 25 25 40 15 50 15 C 60 15 75 25 75 45 C 85 45 90 55 85 65 C 80 75 70 75 65 70 C 60 75 55 75 50 70 C 45 75 40 75 35 70 C 30 75 20 75 15 65 C 10 55 15 45 25 45 Z" fill="#ff9600" />
      
      {/* Brain Folds (Lines) */}
      <path d="M 35 25 Q 45 35 35 45 M 65 25 Q 55 35 65 45 M 25 55 Q 35 60 25 65 M 75 55 Q 65 60 75 65 M 45 20 Q 50 30 55 20 M 45 50 Q 50 60 55 50" stroke="#e58700" strokeWidth="3" strokeLinecap="round" fill="none" />
      
      {/* Eyes */}
      <circle cx="40" cy="45" r="5" fill="white" />
      <circle cx="60" cy="45" r="5" fill="white" />
      <circle cx="42" cy="45" r="2" fill="#1e293b" />
      <circle cx="62" cy="45" r="2" fill="#1e293b" />
      
      {/* Smile */}
      <path d="M 45 55 Q 50 60 55 55" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" fill="none" />
      
      {/* Superhero Mask */}
      <path d="M 30 40 Q 50 45 70 40 L 75 50 Q 50 55 25 50 Z" fill="#1cb0f6" opacity="0.9" />
    </svg>
  );

  if (state === "flappy") {
    return (
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
        className={className}
      >
        <BrainMascot />
      </motion.div>
    );
  }

  return (
    <div className={className}>
      <BrainMascot />
    </div>
  );
}
