// Animation constants shared across GSAP and Framer Motion
export const EASE_PREMIUM = [0.76, 0, 0.24, 1] as const;
export const EASE_SMOOTH = [0.4, 0, 0.2, 1] as const;
export const EASE_SPRING = { type: "spring", stiffness: 300, damping: 30 } as const;

export const DURATION = {
  fast: 0.3,
  base: 0.5,
  slow: 0.8,
  crawl: 1.2,
} as const;

export const GSAP_DEFAULTS = {
  ease: "power3.out",
  duration: DURATION.slow,
} as const;

// Page transition variants
export const pageTransition = {
  initial: { opacity: 0, scale: 0.96 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: DURATION.slow,
      ease: EASE_PREMIUM,
    },
  },
};

// Fade up variants for staggered children
export const fadeUpVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.base,
      ease: EASE_PREMIUM,
      delay: i * 0.1,
    },
  }),
};

// Card hover variants
export const cardHoverVariants = {
  rest: {
    scale: 1,
    boxShadow: "0 4px 32px -4px rgba(28,28,40,0.08)",
  },
  hover: {
    scale: 1.03,
    boxShadow: "0 20px 60px -12px rgba(185,72,100,0.25)",
    transition: {
      duration: 0.3,
      ease: EASE_SMOOTH,
    },
  },
};

// Button magnetic effect config
export const MAGNETIC_STRENGTH = 0.35;
export const MAGNETIC_RADIUS = 120; // px

// Cursor config
export const CURSOR_TRAIL_COUNT = 8;
export const CURSOR_LERP_MIN = 0.05;
export const CURSOR_LERP_MAX = 0.5;

// GSAP ScrollTrigger defaults
export const SCROLL_TRIGGER_DEFAULTS = {
  start: "top 85%",
  toggleActions: "play none none none",
};
