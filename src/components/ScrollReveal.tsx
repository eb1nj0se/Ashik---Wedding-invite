import type { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
  immediate?: boolean;
}

/**
 * GPU-composited scroll reveal wrapper using opacity and transform only.
 * Triggers once as the element enters the viewport, staying smooth on iOS Safari.
 */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.65,
  y = 22,
  scale = 1,
  immediate = false,
}: ScrollRevealProps) {
  const initialState = { opacity: 0, y, scale };
  const targetState = { opacity: 1, y: 0, scale: 1 };

  if (immediate) {
    return (
      <motion.div
        initial={initialState}
        animate={targetState}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initialState}
      whileInView={targetState}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Delicate 2px champagne-gold reading progress hairline pinned to the sticky header.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-[2px] w-full origin-left bg-gradient-to-r from-[#C5A276]/70 via-[#8C646B] to-[#C5A276]"
    />
  );
}
