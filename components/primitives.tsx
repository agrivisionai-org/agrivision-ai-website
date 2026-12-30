'use client';

import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  eager = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Above-the-fold: animate transform only so the element paints immediately. Fading an
   *  LCP element in from opacity:0 delays LCP by the length of the fade. */
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  // Honour the OS setting. The investors components each call this already; doing
  // it in the shared primitive covers every section that reveals on scroll.
  //
  // `initial` must NOT depend on this. useReducedMotion is false on the server,
  // so branching there makes the server emit opacity:0 while a reduced-motion
  // client renders the final styles, and React reports a hydration mismatch.
  // Only `animate` and `transition` branch: neither affects server output, and
  // a zero-length transition means the content simply appears, without motion
  // and without waiting to be scrolled into view.
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={eager ? { y } : { opacity: 0, y }}
      animate={
        reduce ? { opacity: 1, y: 0 } : eager ? { y: 0 } : inView ? { opacity: 1, y: 0 } : {}
      }
      transition={reduce ? { duration: 0 } : { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      // The `reveal` class exists so the <noscript> rule in app/layout.tsx can force these
      // visible. Without JS, framer-motion never animates and the inline opacity:0 would
      // leave the whole page blank below the hero.
      className={eager ? className : className ? `reveal ${className}` : 'reveal'}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({
  to,
  duration = 1800,
  prefix = '',
  suffix = '',
  format,
}: {
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  format?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  const display = format ? format(val) : Math.round(val).toLocaleString();
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-eyebrow">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-primary shadow-[0_0_8px_1px_rgba(15,107,62,0.5)]" />
      {children}
    </div>
  );
}

export function GradientOrb({
  className,
  color = '#0F6B3E',
  size = 600,
}: {
  className?: string;
  color?: string;
  size?: number;
}) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full opacity-[0.13] ${className ?? ''}`}
      style={{
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        width: size,
        height: size,
      }}
    />
  );
}
