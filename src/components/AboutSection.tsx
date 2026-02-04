'use client';

import { useEffect, useRef } from 'react';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('revealed');
            }, index * 50);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-text');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-content">
          <div className="about-image reveal-text">
            <div className="image-placeholder">
              <span>JN</span>
            </div>
          </div>
          <div className="about-text">
            <div className="section-label reveal-text">About</div>
            <h2 className="about-title reveal-text">
              I solve problems through design, strategy, and systems.
            </h2>
            <div className="about-body">
              <p className="reveal-text">
                Too many talented Black professionals have brilliant businesses but DIY digital presence that doesn&apos;t match their expertise.
              </p>
              <p className="reveal-text">
                I&apos;m a Creative Strategist — part designer, part developer, part systems thinker. I use AI as a force multiplier to deliver what used to require big agency budgets.
              </p>
              <p className="reveal-text">
                <strong>This isn&apos;t for everyone.</strong> I work with serious professionals ready to invest in their infrastructure. If you want a strategic partner who actually shows up — let&apos;s talk.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
