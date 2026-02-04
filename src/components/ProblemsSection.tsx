'use client';

import { useEffect, useRef } from 'react';

const problems = [
  {
    number: '01',
    title: 'No time to figure it out',
    description: "You're busy building your practice. Learning web design, branding, and automation shouldn't be your job."
  },
  {
    number: '02',
    title: "DIY doesn't match your expertise",
    description: 'Your Canva graphics and template website make you look less credible than you actually are.'
  },
  {
    number: '03',
    title: 'Need someone who gets it',
    description: 'You want a partner who understands your context, not a generic agency that treats you like a ticket.'
  }
];

export default function ProblemsSection() {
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
    <section className="problems-section" ref={sectionRef}>
      <div className="container">
        <div className="problems-grid">
          {problems.map((problem) => (
            <div key={problem.number} className="problem-item reveal-text">
              <span className="problem-number">{problem.number}</span>
              <h3>{problem.title}</h3>
              <p>{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
