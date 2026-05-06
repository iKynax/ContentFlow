import { useEffect, useRef, useState } from 'react';
import { useInView, useMotionValue, useSpring } from 'motion/react';

interface CountUpProps {
  to: number;
  from?: number;
  direction?: 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  separator?: string;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}

export function CountUp({
  to,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  separator = ',',
  decimals = 0,
  suffix = '',
  prefix = '',
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [displayValue, setDisplayValue] = useState(
    direction === 'up' ? String(from) : String(to)
  );

  const motionValue = useMotionValue(direction === 'up' ? from : to);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
    duration: duration * 1000,
  });

  useEffect(() => {
    if (isInView) {
      setTimeout(() => {
        motionValue.set(direction === 'up' ? to : from);
      }, delay * 1000);
    }
  }, [isInView, delay, to, from, direction, motionValue]);

  useEffect(() => {
    springValue.on('change', (latest) => {
      const formatted = Intl.NumberFormat('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(Number(latest.toFixed(decimals)));
      setDisplayValue(formatted.replace(/,/g, separator));
    });
  }, [springValue, decimals, separator]);

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {prefix}{displayValue}{suffix}
    </span>
  );
}
