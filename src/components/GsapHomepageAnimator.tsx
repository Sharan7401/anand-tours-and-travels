"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function GsapHomepageAnimator({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from(".hero-wordmark", {
        y: 50,
        scale: 0.96,
        opacity: 0,
        duration: 1.15,
        ease: "power3.out",
      });

      gsap.from(".hero-stagger", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.15,
      });

      // Continuous subtle float on hero preview card
      gsap.to(".hero-stagger:last-child", {
        y: -8,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Scrub parallax on giant hero wordmark
      gsap.to(".hero-wordmark", {
        yPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // About section reveal + opposing photo parallax
      gsap.from(".about-reveal", {
        y: 35,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 80%",
          once: true,
        },
      });

      gsap.to(".about-reveal:first-child", {
        y: -20,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".about-reveal:last-child", {
        y: 22,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Stat cards stagger + count-up
      gsap.from(".stat-card", {
        y: 36,
        scale: 0.96,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 82%",
          once: true,
        },
      });

      document.querySelectorAll<HTMLElement>("[data-count-target]").forEach((el) => {
        const target = Number(el.dataset.countTarget || "0");
        const suffix = el.dataset.countSuffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });

      // Packages 2x2 stagger
      gsap.from(".package-card", {
        y: 34,
        scale: 0.97,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#packages",
          start: "top 75%",
          once: true,
        },
      });

      // Journey 6-card grid stagger
      gsap.from(".journey-card", {
        y: 28,
        scale: 0.97,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".journey-grid",
          start: "top 80%",
          once: true,
        },
      });

      // Soft blue split 01/02/03 cards slide in
      gsap.from(".why-card", {
        x: 44,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-section",
          start: "top 78%",
          once: true,
        },
      });

      // Gallery 5-card fan-out + subtle scrub motion
      gsap.from(".gallery-card", {
        scale: 0.85,
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: ".gallery-strip",
          start: "top 82%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
