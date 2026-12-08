import { motion, useReducedMotion } from 'framer-motion';

/**
 * Restrained scroll-reveal wrapper that respects prefers-reduced-motion
 * and never blocks reading or keyboard navigation.
 */
export function Reveal({ children, delay = 0, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Consistent editorial section header with warm terracotta motif and hairline rule.
 */
export function SectionHeading({ eyebrow, title, subtitle, id }) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-block h-2 w-2 rounded-full bg-[#C96B4B]"
        />
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#77736B]">
          {eyebrow}
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-[#E8DED0]" />
      </div>
      <h2
        id={id}
        className="font-serif text-3xl leading-[1.15] tracking-[-0.01em] text-[#262522] sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#77736B]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
