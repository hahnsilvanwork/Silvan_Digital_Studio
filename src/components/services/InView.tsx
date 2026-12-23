'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Marks its content once it has scrolled into view, so an example plays where it is seen. */
export function InView({ className, children }: { readonly className?: string; readonly children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState<'no' | 'waiting' | 'yes'>('no');
  useEffect(() => {
    const element = root.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen('yes'); observer.disconnect(); } else setSeen('waiting');
    }, { threshold: .45 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={root} className={className} data-seen={seen}>{children}</div>;
}
