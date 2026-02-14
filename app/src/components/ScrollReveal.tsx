import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  animation?: 'fadeInUp' | 'fadeIn' | 'scaleIn' | 'slideInLeft' | 'slideInRight';
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  threshold?: number;
  once?: boolean;
}

export function ScrollReveal({
  children,
  className = '',
  animation = 'fadeInUp',
  delay = 0,
  duration = 0.6,
  y = 40,
  x = 60,
  threshold = 0.2,
  once = true,
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [once, threshold]);

  const getAnimationStyles = () => {
    const baseTransition = `all ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`;
    
    const animations = {
      fadeInUp: {
        hidden: { opacity: 0, transform: `translateY(${y}px)` },
        visible: { opacity: 1, transform: 'translateY(0)' },
      },
      fadeIn: {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      },
      scaleIn: {
        hidden: { opacity: 0, transform: 'scale(0.9)' },
        visible: { opacity: 1, transform: 'scale(1)' },
      },
      slideInLeft: {
        hidden: { opacity: 0, transform: `translateX(-${x}px)` },
        visible: { opacity: 1, transform: 'translateX(0)' },
      },
      slideInRight: {
        hidden: { opacity: 0, transform: `translateX(${x}px)` },
        visible: { opacity: 1, transform: 'translateX(0)' },
      },
    };

    const { hidden, visible } = animations[animation];

    return {
      transition: baseTransition,
      ...(isVisible ? visible : hidden),
    };
  };

  return (
    <div
      ref={elementRef}
      className={className}
      style={getAnimationStyles()}
    >
      {children}
    </div>
  );
}