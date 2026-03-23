"use client";

import { useEffect, useRef } from "react";

export function HeroClient() {
  const blobRef  = useRef<HTMLDivElement>(null);
  const cardRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 16;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      if (blobRef.current)
        blobRef.current.style.transform = `translate(calc(-30% + ${x}px), calc(-50% + ${y}px))`;
      if (cardRef.current)
        cardRef.current.style.transform = `translateY(${-y * 0.4}px)`;
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return { blobRef, cardRef };
}

export function ScrollReveal({ children, delay = 0, className = "" }: {
  children: React.ReactNode;
  delay?:   number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("in-view"); },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-block ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}