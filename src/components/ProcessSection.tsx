'use client';

import { useEffect, useRef } from 'react';

const steps = [
  {
    number: '01',
    title: 'Strategy Call',
    description: 'We dig into your business, audience, and goals. I help you clarify your message before we build anything.',
    time: '30 min, free'
  },
  {
    number: '02',
    title: 'Discovery',
    description: 'Deep-dive questionnaire, research into your space, and a full creative brief. Crystal clear direction.',
    time: 'Week 1'
  },
  {
    number: '03',
    title: 'Build',
    description: 'Brand identity, website, and automation — all happening in parallel. AI-augmented for speed without sacrificing quality.',
    time: 'Weeks 2-3'
  },
  {
    number: '04',
    title: 'Launch',
    description: "Review, revisions, handoff documentation, and training. You're ready to run.",
    time: 'Week 4'
  }
];

export default function ProcessSection() {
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
    <section className="process-section" id="process" ref={sectionRef}>
      <div className="container">
        <div className="section-label reveal-text">Process</div>
        <h2 className="section-title reveal-text">How It Works</h2>

        <div className="process-timeline">
          {steps.map((step) => (
            <div key={step.number} className="process-step reveal-text">
              <div className="step-indicator">
                <span className="step-number">{step.number}</span>
                <div className="step-line"></div>
              </div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="step-time">{step.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
