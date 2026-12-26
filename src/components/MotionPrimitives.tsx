import { useRef, type ReactNode } from 'react';
import { motion, useInView } from 'motion/react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FadeInSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function FadeInUp({
  children,
  className = '',
  delay = 0,
}: FadeInSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT_EXPO }}
      style={{ willChange: 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionEyebrow({
  number,
  label,
  className = '',
}: {
  number: string;
  label: string;
  className?: string;
}) {
  return (
    <p
      className={`inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.25em] text-secondary ${className}`}
    >
      <span className="text-primary">{number}</span>
      <span
        aria-hidden="true"
        className="h-px w-8 bg-gradient-to-r from-primary to-secondary"
      />
      <span>{label}</span>
    </p>
  );
}

export function WordRotateHeading({
  words,
  gradientFromIndex,
  className = '',
}: {
  words: string[];
  gradientFromIndex?: number;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  return (
    <h2
      ref={ref}
      style={{ perspective: '800px', WebkitPerspective: '800px' }}
      className={`font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.25rem] ${className}`}
    >
      {words.map((word, idx) => {
        const isGradient =
          gradientFromIndex !== undefined && idx >= gradientFromIndex;
        return (
          <motion.span
            key={`${word}-${idx}`}
            initial={{ opacity: 0, y: 20, rotateX: -50 }}
            animate={
              inView
                ? { opacity: 1, y: 0, rotateX: 0 }
                : { opacity: 0, y: 20, rotateX: -50 }
            }
            transition={{
              duration: 0.5,
              delay: idx * 0.07,
              ease: EASE_OUT_EXPO,
            }}
            style={{
              WebkitBackfaceVisibility: 'hidden',
              backfaceVisibility: 'hidden',
              transformStyle: 'preserve-3d',
            }}
            className={`mr-[0.26em] inline-block origin-bottom ${
              isGradient ? 'text-gradient' : ''
            }`}
          >
            {word}
          </motion.span>
        );
      })}
    </h2>
  );
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function OdometerValue({
  value,
  className = '',
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  return (
    <span
      ref={ref}
      className={`inline-flex items-baseline font-display tabular-nums leading-[1.15] ${className}`}
    >
      {value.split('').map((char, i) => {
        const digit = Number(char);
        const isNumeric = char >= '0' && char <= '9';
        if (!isNumeric) {
          return (
            <span key={`${char}-${i}`} className="inline-block">
              {char}
            </span>
          );
        }

        return (
          <span
            key={`d-${i}`}
            className="relative inline-block h-[1.15em] w-[0.62em] overflow-hidden align-bottom"
          >
            <motion.span
              initial={{ y: '0%' }}
              animate={inView ? { y: `-${digit * 10}%` } : { y: '0%' }}
              transition={{
                duration: 0.85,
                delay: i * 0.055,
                ease: EASE_OUT_EXPO,
              }}
              style={{ willChange: 'transform' }}
              className="flex flex-col items-center"
            >
              {DIGITS.map((d) => (
                <span
                  key={d}
                  className="flex h-[1.15em] items-center justify-center leading-[1.15em]"
                >
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
