'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import MagneticButton from './MagneticButton';

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);
  const titleLinesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create master timeline for hero entrance
      const tl = gsap.timeline({ delay: 0.3 });

      // Eyebrow drops in
      if (eyebrowRef.current) {
        tl.fromTo(eyebrowRef.current,
          { opacity: 0, y: -30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
        );
      }

      // Title lines animate in with stagger
      titleLinesRef.current.forEach((line, i) => {
        if (line) {
          tl.fromTo(line,
            {
              opacity: 0,
              y: 80,
              rotateX: -40,
              filter: 'blur(10px)',
            },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              filter: 'blur(0px)',
              duration: 0.8,
              ease: 'power3.out',
            },
            i === 0 ? '-=0.2' : '-=0.5'
          );
        }
      });

      // Description fades in
      if (descriptionRef.current) {
        tl.fromTo(descriptionRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          '-=0.3'
        );
      }

      // CTA button bounces in
      if (ctaRef.current) {
        tl.fromTo(ctaRef.current,
          { opacity: 0, scale: 0.8, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' },
          '-=0.2'
        );
      }
    });

    // Parallax effect on scroll
    const handleScroll = () => {
      if (!contentRef.current) return;
      const scrollY = window.pageYOffset;
      const windowHeight = window.innerHeight;

      if (scrollY < windowHeight) {
        const opacity = 1 - (scrollY / windowHeight) * 1.2;
        const translateY = scrollY * 0.3;
        const scale = 1 - (scrollY / windowHeight) * 0.1;
        contentRef.current.style.opacity = String(Math.max(0, opacity));
        contentRef.current.style.transform = `translateY(${translateY}px) scale(${Math.max(0.9, scale)})`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="hero">
      <div className="hero-content" ref={contentRef}>
        <div className="hero-eyebrow">
          <span ref={eyebrowRef} style={{ display: 'inline-block' }}>Digital Infrastructure</span>
        </div>
        <h1 className="hero-title">
          <span
            className="title-line"
            ref={el => { titleLinesRef.current[0] = el }}
            style={{ display: 'block', transformStyle: 'preserve-3d' }}
          >
            Build a presence
          </span>
          <span
            className="title-line"
            ref={el => { titleLinesRef.current[1] = el }}
            style={{ display: 'block', transformStyle: 'preserve-3d' }}
          >
            that matches your
          </span>
          <span
            className="title-line title-emphasis"
            ref={el => { titleLinesRef.current[2] = el }}
            style={{ display: 'block', transformStyle: 'preserve-3d' }}
          >
            ambition.
          </span>
        </h1>
        <p className="hero-description" ref={descriptionRef}>
          I help serious Black professionals create websites, branding, and systems that work — so they can focus on building their business.
        </p>
        <div className="hero-cta" ref={ctaRef}>
          <MagneticButton href="#contact" className="btn-primary">
            <span>Start a Project</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </MagneticButton>
        </div>
      </div>
      <div className="hero-scroll">
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}
