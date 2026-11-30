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
      // Hero entrance (visible immediately, subtle motion)
      gsap.from(".hero-wordmark", {
        y: 32,
        scale: 0.98,
        duration: 1.0,
        ease: "power3.out",
      });

      gsap.from(".hero-stagger", {
        y: 22,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });

      // Gentle float on hero preview card
      gsap.to(".hero-stagger:last-child", {
        y: -7,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Scrub parallax on giant hero wordmark
      gsap.to(".hero-wordmark", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Opposing parallax on About photos (never hides opacity)
      gsap.to(".about-reveal:first-child", {
        y: -18,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".about-reveal:last-child", {
        y: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // Stat cards subtle lift on scroll (immediateRender: false so never hidden!)
      gsap.from(".stat-card", {
        y: 24,
        scale: 0.97,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 88%",
          once: true,
        },
      });

      // Animated count-up on stat numbers
      document.querySelectorAll<HTMLElement>("[data-count-target]").forEach((el) => {
        const target = Number(el.dataset.countTarget || "0");
        const suffix = el.dataset.countSuffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });

      // Packages 2x2 subtle motion (never opacity: 0)
      gsap.from(".package-card", {
        y: 24,
        scale: 0.98,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: "#packages",
          start: "top 85%",
          once: true,
        },
      });

      // Journey 6-card grid subtle motion
      gsap.from(".journey-card", {
        y: 20,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".journey-grid",
          start: "top 88%",
          once: true,
        },
      });

      // Why Choose Us 01/02/03 cards subtle slide
      gsap.from(".why-card", {
        x: 28,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".why-section",
          start: "top 85%",
          once: true,
        },
      });

      // Gallery 5-card fan-out
      gsap.from(".gallery-card", {
        scale: 0.92,
        y: 20,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".gallery-strip",
          start: "top 88%",
          once: true,
        },
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
