import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether a DOM element is within (or near) the viewport.
 * @param {object} options
 * @param {string} [options.rootMargin="200px"] - Margin around the viewport to pre-warm before entering.
 * @param {boolean} [options.initialInView=false] - Initial visibility state before observer fires.
 * @returns {[React.RefObject, boolean]}
 */
export function useInView({ rootMargin = "200px", initialInView = false } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(initialInView);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, inView];
}
