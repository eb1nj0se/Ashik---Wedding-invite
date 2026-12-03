import { useRef, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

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

interface GlidingCardSectionProps {
  children: ReactNode;
  id?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
  /** Keep Hero at full scale/opacity on initial load; only gently recede as user scrolls away */
  isFirstCard?: boolean;
}

/**
 * Scroll-linked stationery card transition:
 * - Glides smoothly upward into focus as you scroll to the next card
 * - Gently settles & recedes as the following card rises into view
 * - Uses spring-damped GPU transforms + gentle proximity scroll-snap for silky iOS feel
 */
export function GlidingCardSection({
  children,
  id,
  ariaLabel,
  ariaLabelledBy,
  className = '',
  isFirstCard = false,
}: GlidingCardSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.45,
  });

  const y = useTransform(
    smoothProgress,
    isFirstCard ? [0, 0.72, 1] : [0, 0.24, 0.78, 1],
    isFirstCard ? [0, 0, -18] : [38, 0, 0, -16]
  );

  const scale = useTransform(
    smoothProgress,
    isFirstCard ? [0, 0.72, 1] : [0, 0.24, 0.78, 1],
    isFirstCard ? [1, 1, 0.975] : [0.968, 1, 1, 0.975]
  );

  const opacity = useTransform(
    smoothProgress,
    isFirstCard ? [0, 0.78, 1] : [0, 0.18, 0.82, 1],
    isFirstCard ? [1, 1, 0.86] : [0.72, 1, 1, 0.86]
  );

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={`invitation-card-snap relative ${className}`}
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y, scale, opacity }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </section>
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
      className="h-[2px] w-full origin-left bg-gradient-to-r from-[#C5A276]/75 via-[#7A3543] to-[#C5A276]"
    />
  );
}
