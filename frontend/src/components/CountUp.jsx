import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export default function CountUp({ value, duration = 2, decimals = 0 }) {
  const [hasStarted, setHasStarted] = useState(false);
  const springValue = useSpring(0, {
    duration: duration * 1000,
    bounce: 0
  });

  const displayValue = useTransform(springValue, (current) => 
    current.toFixed(decimals)
  );

  useEffect(() => {
    // Small delay to ensure smooth transition before counting starts
    const timer = setTimeout(() => {
      setHasStarted(true);
      springValue.set(typeof value === 'number' ? value : parseFloat(value) || 0);
    }, 300);
    return () => clearTimeout(timer);
  }, [value, springValue]);

  return <motion.span>{displayValue}</motion.span>;
}
