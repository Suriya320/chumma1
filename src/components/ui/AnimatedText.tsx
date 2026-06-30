import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

const COMPONENT_MAP = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
};

export function AnimatedText({ children, className, delay = 0, as = 'h2' }: AnimatedTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-15% 0px' });
  const Component = COMPONENT_MAP[as];

  return (
    <div ref={ref} className="overflow-hidden">
      <Component
        initial={{ y: 80, opacity: 0, rotateX: 20 }}
        animate={isInView ? { y: 0, opacity: 1, rotateX: 0 } : { y: 80, opacity: 0, rotateX: 20 }}
        transition={{
          duration: 1,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
        style={{ transformOrigin: 'center bottom' }}
      >
        {children}
      </Component>
    </div>
  );
}
