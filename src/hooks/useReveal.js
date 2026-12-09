import { useEffect, useRef } from 'react';

/**
 * useReveal — attaches an IntersectionObserver to an element ref
 * and toggles the `is-visible` class when it enters the viewport.
 *
 * Usage:
 *   const ref = useReveal();
 *   <div ref={ref} className="reveal">…</div>
 */
export default function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.unobserve(el); // fire once
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/**
 * useRevealGroup — observes all direct children of a container
 * and reveals them one by one with a stagger delay.
 */
export function useRevealGroup(staggerMs = 80, options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const children = Array.from(container.children);
    children.forEach((child, i) => {
      child.style.transitionDelay = `${i * staggerMs}ms`;
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          children.forEach((child) => child.classList.add('is-visible'));
          observer.unobserve(container);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px', ...options }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [staggerMs]);

  return ref;
}
