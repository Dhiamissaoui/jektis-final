import { useEffect, useRef, useState } from 'react';

// Fades its children in when they scroll into view
export default function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(() => !('IntersectionObserver' in window));

  useEffect(() => {
    if (shown) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setShown(true));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`h-full transition duration-500 ${shown ? '' : 'translate-y-6 opacity-0'}`}>
      {children}
    </div>
  );
}
