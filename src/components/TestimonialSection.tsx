'use client';

import { useEffect, useRef } from 'react';

export default function TestimonialSection() {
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
    <section className="testimonial-section" ref={sectionRef}>
      <div className="container">
        <div className="testimonial reveal-text">
          <blockquote>
            &ldquo;Working with Joshua transformed how I show up professionally. He didn&apos;t just build a website — he helped me clarify my entire message.&rdquo;
          </blockquote>
          <div className="testimonial-author">
            <span className="author-name">Olivia</span>
            <span className="author-role">Therapist & Practice Owner</span>
          </div>
        </div>
      </div>
    </section>
  );
}
