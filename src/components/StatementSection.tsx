'use client';

import { useEffect, useRef } from 'react';

export default function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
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
    <section className="statement-section" ref={sectionRef}>
      <div className="container">
        <h2 className="statement reveal-text">
          You have the <em>talent</em>.<br />
          You need the <em>infrastructure</em>.
        </h2>
      </div>
    </section>
  );
}
