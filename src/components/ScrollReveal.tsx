import React, { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
  once?: boolean;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.65,
  once = true,
}) => {
  let initialY = 0;
  let initialX = 0;

  if (direction === 'up') initialY = 40;
  if (direction === 'down') initialY = -40;
  if (direction === 'left') initialX = 40;
  if (direction === 'right') initialX = -40;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: initialY,
        x: initialX,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0,
      }}
      viewport={{ once, margin: '-50px' }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
