'use client';

import { useEffect, useRef } from 'react';

const reasons = [
  {
    title: 'Strategic',
    description: "I help you figure out what you actually need, not just build what you ask for."
  },
  {
    title: 'AI-Powered',
    description: 'Premium results without agency prices or timelines. Better work, faster.'
  },
  {
    title: 'Cultural Understanding',
    description: 'I get the unique challenges Black professionals face. I build to overcome that.'
  },
  {
    title: 'Reliable',
    description: 'I actually show up. No ghosting, no delays. Here for the long haul.'
  }
];

export default function WhySection() {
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
    <section className="why-section" ref={sectionRef}>
      <div className="container">
        <div className="why-grid">
          <div className="why-left">
            <div className="section-label reveal-text">Why Me</div>
            <h2 className="why-title reveal-text">
              Not just<br />another agency.
            </h2>
          </div>
          <div className="why-right">
            {reasons.map((reason) => (
              <div key={reason.title} className="why-item reveal-text">
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
