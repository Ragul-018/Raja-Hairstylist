import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface BlurInProps {
  word: string;
  className?: string;
  variant?: {
    hidden: { filter: string; opacity: number };
    visible: { filter: string; opacity: number };
  };
  duration?: number;
}

export const BlurIn = ({ word, className, variant, duration = 1 }: BlurInProps) => {
  const defaultVariants = {
    hidden: { filter: "blur(10px)", opacity: 0 },
    visible: { filter: "blur(0px)", opacity: 1 },
  };
  const combinedVariants = variant || defaultVariants;

  return (
    <motion.h1
      initial="hidden"
      animate="visible"
      transition={{ duration }}
      variants={combinedVariants}
      className={className}
    >
      {word}
    </motion.h1>
  );
};

interface GradualSpacingProps {
    text: string;
    className?: string;
}

export const GradualSpacing = ({ text, className }: GradualSpacingProps) => {
  return (
    <div className={`flex justify-center space-x-1 ${className}`}>
      {text.split("").map((char, i) => (
        <motion.h1
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className={className}
        >
          {char === " " ? "\u00A0" : char}
        </motion.h1>
      ))}
    </div>
  );
}
