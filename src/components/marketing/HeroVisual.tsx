"use client";

import { useEffect, useRef } from "react";

export function HeroVisual() {
  const blobRef  = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 16;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      if (blobRef.current)
        blobRef.current.style.transform =
          `translate(calc(-30% + ${x}px), calc(-50% + ${y}px))`;
      if (statsRef.current)
        statsRef.current.style.transform = `translateY(${-y * 0.5}px)`;
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return (
    <div className="hero-visual-root">
      {/* ── Main visual card ── */}
      <div className="hero-main-card">
        <div className="hero-main-inner">
          {/* Purple blob */}
          <div ref={blobRef} className="hero-blob" />

          {/* Calendar art */}
          <div className="cal-art">
            <p className="cal-header-label">March 2026</p>
            <div className="cal-grid">
              {["M","T","W","T","F","S","S"].map((d, i) => (
                <div key={i} className="cal-cell cal-day-label">{d}</div>
              ))}
              {[
                {n:"1",v:""},{n:"2",v:"booked"},{n:"3",v:""},{n:"4",v:"booked"},
                {n:"5",v:""},{n:"6",v:""},{n:"7",v:""},
                {n:"8",v:""},{n:"9",v:""},{n:"10",v:"booked"},{n:"11",v:""},
                {n:"12",v:""},{n:"13",v:""},{n:"14",v:""},
                {n:"15",v:""},{n:"16",v:"booked"},{n:"17",v:""},{n:"18",v:""},
                {n:"19",v:"booked"},{n:"20",v:""},{n:"21",v:""},
                {n:"22",v:""},{n:"23",v:"active"},{n:"24",v:""},{n:"25",v:""},
                {n:"26",v:""},{n:"27",v:""},{n:"28",v:""},
              ].map(({ n, v }, i) => (
                <div
                  key={i}
                  className={`cal-cell ${v === "active" ? "cal-active" : v === "booked" ? "cal-booked" : ""}`}
                >
                  {n}
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Edge blurs */}
        <div className="edge-blur-left" />
        <div className="edge-blur-bottom" />
      </div>

      {/* ── Stats card (top-right, parallax) ── */}
      <div ref={statsRef} className="floating-card card-stats">
        <p className="stats-eyebrow">— Up to</p>
        <p className="stats-number">4×</p>
        <p className="stats-sub">More bookings<br />this week</p>
      </div>

      {/* ── Booking confirmed (left) ── */}
      <div className="floating-card card-confirm">
        <div className="confirm-top">
          <div className="confirm-icon">✓</div>
          <div>
            <p className="confirm-title">Booking confirmed</p>
            <p className="confirm-ref">Ref: BK-4891</p>
          </div>
        </div>
        <div className="confirm-rows">
          <div className="confirm-row"><span>Service</span><span>Hair cut · 45 min</span></div>
          <div className="confirm-row"><span>Provider</span><span>Amara N.</span></div>
          <div className="confirm-row"><span>When</span><span>Sun 22 Mar · 10:30</span></div>
        </div>
      </div>

      {/* ── Pill cards ── */}
      <div className="floating-card card-pill pill-1">
        <span className="pill-dot dot-violet">✓</span>
        <span className="pill-text">Select your service</span>
      </div>
      <div className="floating-card card-pill pill-2">
        <span className="pill-dot dot-blue">✓</span>
        <span className="pill-text">Pick a time slot</span>
      </div>

      {/* ── Provider mini card ── */}
      <div className="floating-card card-provider">
        <div className="provider-avatar">A</div>
        <div>
          <p className="provider-name">Amara Nwosu</p>
          <p className="provider-role">Senior stylist</p>
          <p className="provider-rating">★ 4.9 · 128 reviews</p>
        </div>
      </div>
    </div>
  );
}