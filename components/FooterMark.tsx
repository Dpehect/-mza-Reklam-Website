"use client";

import { useEffect, useRef } from "react";

/** Sayfa sonundaki büyük "İmza" yazısı + görünür olunca kendini çizen imza çizgisi */
export default function FooterMark() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="ftr__mark" ref={ref} aria-hidden="true">
      <span className="ftr__word">İmza</span>
      <svg className="ftr__sig" viewBox="0 0 1200 220" preserveAspectRatio="none">
        <path pathLength={1} d="M40 150 C 160 60, 230 210, 330 140 S 470 40, 560 120 S 700 210, 790 130 S 960 60, 1040 110 C 1090 140, 1130 120, 1170 70" />
      </svg>
      <span className="ftr__sub">Reklam · Adana</span>
    </div>
  );
}
