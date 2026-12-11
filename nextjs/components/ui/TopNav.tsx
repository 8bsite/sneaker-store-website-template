'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The fixed top bar: hides while scrolling down, shows again when scrolling up or when focus enters it. */
export default function TopNav({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const nav = ref.current;
    if (!nav) return;
    let last = window.scrollY, ticking = false, frame = 0;
    const update = () => {
      ticking = false;
      const y = window.scrollY, delta = y - last;
      if (Math.abs(delta) < 4) return;
      if (delta > 0 && y > nav.offsetHeight * 2) setHidden(true);
      else if (delta < 0) setHidden(false);
      last = y;
    };
    const onScroll = () => { if (!ticking) { ticking = true; frame = requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);
  return (
    <header ref={ref} id="top-nav" data-8b-section="navigation" data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
      {children}
    </header>
  );
}
