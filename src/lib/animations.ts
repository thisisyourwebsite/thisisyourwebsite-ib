// Animation utilities using CSS and Intersection Observer

// Easing functions as CSS cubic-bezier
export const easings = {
  expoOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
  expoIn: 'cubic-bezier(0.7, 0, 0.84, 0)',
  elastic: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
  dramatic: 'cubic-bezier(0.87, 0, 0.13, 1)',
  magnetic: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
};

// Duration presets in seconds
export const durations = {
  micro: 0.15,
  fast: 0.3,
  medium: 0.6,
  slow: 1,
  ambient: 8,
};

// Stagger presets in seconds
export const staggers = {
  cascade: 0.08,
  ripple: 0.1,
  wave: 0.12,
  dramatic: 0.2,
};

// Intersection Observer helper for scroll animations
export function createScrollObserver(
  element: Element,
  callback: (isIntersecting: boolean) => void,
  options: IntersectionObserverInit = { threshold: 0.2 }
): IntersectionObserver {
  const observer = new IntersectionObserver(([entry]) => {
    callback(entry.isIntersecting);
  }, options);

  observer.observe(element);
  return observer;
}

// Count up animation helper
export function animateCountUp(
  element: HTMLElement,
  target: number,
  duration: number = 2000,
  suffix: string = ''
): void {
  const startTime = performance.now();
  const startValue = 0;

  function update(currentTime: number): void {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(startValue + (target - startValue) * easeOut);
    
    element.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}