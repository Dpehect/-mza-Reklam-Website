"use client";

import { useRef } from "react";
import { ABOUT_IMAGE } from "@/lib/works";
import { gsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";

const STATEMENT =
  "İMZA, markaların akılda kalan anlarını çeken bir reklam filmi ve kampanya stüdyosu. Fikirden sete, kurgudan yayına kadar her işi aynı küçük ekip yürütür. Bu yüzden ekranda gördüğünüz film, ilk toplantıda konuştuğumuz fikrin ta kendisidir.";

const PRINCIPLES = [
  {
    t: "Önce fikir",
    d: "Kamera açılmadan önce tek cümleyle anlatılabilen bir fikir ararız. Bulamadıysak çekmeyiz.",
  },
  {
    t: "Küçük ekip, tam prodüksiyon",
    d: "Yönetmen, yapımcı ve kurgucu ilk günden masada. Arada aracı yok, yolda kaybolan fikir yok.",
  },
  {
    t: "Her ekran için ayrı ritim",
    d: "Televizyon, sinema, dikey ekran. Aynı hikâye, her kanalda kendi temposuyla kurgulanır.",
  },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about__statement .w",
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: ".about__statement", start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
      gsap.fromTo(
        ".about__photo",
        { clipPath: "inset(18% 12% 18% 12%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "power2.out",
          scrollTrigger: { trigger: ".about__photo", start: "top 90%", end: "top 30%", scrub: true },
        },
      );
      gsap.fromTo(
        ".about__photo img",
        { yPercent: -10, scale: 1.15 },
        { yPercent: 10, scale: 1.05, ease: "none", scrollTrigger: { trigger: ".about__photo", start: "top bottom", end: "bottom top", scrub: true } },
      );
      gsap.from(".about__item", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about__list", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="about theme-light" id="hakkimizda" ref={root} aria-labelledby="about-label">
      <div className="wrap">
        <p className="label section-label" id="about-label">
          <span>(01)</span> Hakkımızda
        </p>
        <p className="about__statement">
          {STATEMENT.split(" ").map((w, i) => (
            <span className="w" key={i}>
              {w}{" "}
            </span>
          ))}
        </p>

        <div className="about__grid">
          <figure className="about__photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ABOUT_IMAGE} alt="Stüdyoda bir çekim: ışık kurulumu, kamera ve ekip" loading="lazy" />
            <figcaption className="label">Stüdyo günü — Lera Moda, 2025</figcaption>
          </figure>

          <div className="about__side">
            <h3 className="about__sub">Nasıl çalışıyoruz</h3>
            <ol className="about__list">
              {PRINCIPLES.map((p, i) => (
                <li className="about__item" key={p.t}>
                  <span className="about__n">0{i + 1}</span>
                  <div>
                    <h4>{p.t}</h4>
                    <p>{p.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
