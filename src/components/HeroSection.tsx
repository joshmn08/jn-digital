'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger hero elements immediately with stagger
    const heroElements = document.querySelectorAll('.hero .reveal-text');
    heroElements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('revealed');
      }, 200 + (index * 100));
    });

    // Parallax effect on scroll
    const handleScroll = () => {
      if (!contentRef.current) return;
      const scrollY = window.pageYOffset;
      const windowHeight = window.innerHeight;

      if (scrollY < windowHeight) {
        const opacity = 1 - (scrollY / windowHeight) * 1.2;
        const translateY = scrollY * 0.2;
        contentRef.current.style.opacity = String(Math.max(0, opacity));
        contentRef.current.style.transform = `translateY(${translateY}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero">
      <div className="hero-content" ref={contentRef}>
        <div className="hero-eyebrow">
          <span className="reveal-text">Digital Infrastructure</span>
        </div>
        <h1 className="hero-title">
          <span className="title-line reveal-text">Build a presence</span>
          <span className="title-line reveal-text">that matches your</span>
          <span className="title-line title-emphasis reveal-text">ambition.</span>
        </h1>
        <p className="hero-description reveal-text">
          I help serious Black professionals create websites, branding, and systems that work — so they can focus on building their business.
        </p>
        <div className="hero-cta reveal-text">
          <Link href="#contact" className="btn-primary">
            <span>Start a Project</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>
      <div className="hero-scroll">
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}
