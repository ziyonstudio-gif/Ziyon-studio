import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, ReactNode } from 'react';

interface StickyScrollSectionProps {
  children: ReactNode;
  className?: string;
}

export function StickyScrollSection({ children, className = '' }: StickyScrollSectionProps) {
  return (
    <div className={`sticky top-0 ${className}`}>
      {children}
    </div>
  );
}

interface ParallaxScrollProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxScroll({ children, offset = 50, className = '' }: ParallaxScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  className?: string;
}

export function ScrollReveal({ 
  children, 
  direction = 'up', 
  delay = 0,
  className = '' 
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  
  const getTransform = () => {
    switch (direction) {
      case 'up':
        return useTransform(scrollYProgress, [0, 0.3], [100, 0]);
      case 'down':
        return useTransform(scrollYProgress, [0, 0.3], [-100, 0]);
      case 'left':
        return useTransform(scrollYProgress, [0, 0.3], [100, 0]);
      case 'right':
        return useTransform(scrollYProgress, [0, 0.3], [-100, 0]);
    }
  };

  const transform = getTransform();
  
  const getStyle = () => {
    if (direction === 'left' || direction === 'right') {
      return { x: transform, opacity };
    }
    return { y: transform, opacity };
  };

  return (
    <motion.div
      ref={ref}
      style={getStyle()}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollScaleProps {
  children: ReactNode;
  className?: string;
}

export function ScrollScale({ children, className = '' }: ScrollScaleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PinSectionProps {
  children: ReactNode;
  className?: string;
  pinSpacing?: boolean;
}

export function PinSection({ children, className = '', pinSpacing = true }: PinSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.9, 1], [1, 1, 0]);

  return (
    <div className={`relative ${pinSpacing ? 'h-[200vh]' : ''}`}>
      <motion.div
        ref={ref}
        style={{ opacity }}
        className={`sticky top-0 ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollProgressBarProps {
  color?: string;
  height?: number;
}

export function ScrollProgressBar({ color = '#14B8A6', height = 4 }: ScrollProgressBarProps) {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{
        scaleX: scrollYProgress,
        backgroundColor: color,
        height: `${height}px`,
        transformOrigin: 'left',
      }}
      className="fixed top-0 left-0 right-0 z-50"
    />
  );
}

interface HorizontalScrollProps {
  children: ReactNode[];
  className?: string;
}

export function HorizontalScroll({ children, className = '' }: HorizontalScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', `-${(children.length - 1) * 100}%`]
  );

  return (
    <div ref={ref} className={`relative h-[${children.length * 100}vh]`}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          style={{ x }}
          className={`flex h-full ${className}`}
        >
          {children.map((child, index) => (
            <div key={index} className="w-screen h-full flex-shrink-0">
              {child}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
