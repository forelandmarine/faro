"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useHorizontalScroll } from "./HorizontalScroll";
import Lighthouse from "./Lighthouse";
import dynamic from "next/dynamic";
import { PanelLink } from "./PanelLink";

const AnimatedCode = dynamic(() => import("./AnimatedCode"), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollTween, isHorizontal } = useHorizontalScroll();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (isHorizontal && !scrollTween) return;

    const ctx = gsap.context(() => {
      const triggerBase =
        isHorizontal && scrollTween
          ? {
              containerAnimation: scrollTween,
              start: "left 65%",
              toggleActions: "play none none none" as const,
            }
          : { start: "top 65%" };

      gsap.from(".about-reveal", {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          ...triggerBase,
        },
      });

      // Lighthouse illustration entrance
      gsap.from(".about-lighthouse", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          ...triggerBase,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [scrollTween, isHorizontal]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="panel relative flex items-center md:items-start px-5 md:px-16 lg:px-24 py-12 md:py-0 md:pt-[13vh]"
    >
      <div className="max-w-6xl mx-auto relative z-10 w-full flex flex-col md:flex-row items-start gap-10 md:gap-12 lg:gap-20">
        {/* Text */}
        <div className="max-w-lg flex-1">
          <div className="about-reveal mb-6 md:mb-8">
            <Lighthouse size={20} color="#4A8C86" />
          </div>

          <div className="about-reveal">
            <p className="text-xl md:text-2xl leading-snug md:leading-relaxed text-foreground/90 font-medium">
              Faro is a small design and development studio. We design and build websites and brand identities.
            </p>
          </div>

          <div className="about-reveal mt-5 md:mt-6 space-y-4 text-foreground/80 text-base leading-relaxed">
            <p>
              The studio began with its own projects: a superyacht
              consultancy, a pilates studio in Palma and an annual publication
              for first-time yacht owners. Each was designed, written and built
              in-house, and the same approach is now offered to clients.
            </p>
            <p>
              There are no account managers. You deal directly with the person
              who designs the work and writes the code, from the first
              conversation to launch.
            </p>
          </div>

          <div className="about-reveal mt-8 md:mt-10 flex items-center gap-4">
            <div className="w-px h-8 bg-accent/30" />
            <div>
              <span className="text-foreground/80 text-sm font-medium">Jack</span>
              <span className="text-foreground/70 text-sm">, Founder</span>
            </div>
          </div>

          <PanelLink href="/about">About the studio</PanelLink>
        </div>

        {/* Animated code block — section signature, shown on all sizes */}
        <div className="about-lighthouse flex-shrink-0 w-full md:w-[320px] lg:w-[380px] mt-2 about-code-portrait">
          <AnimatedCode />
        </div>
      </div>

    </section>
  );
}
