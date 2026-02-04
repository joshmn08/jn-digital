'use client';

import { useRef } from 'react';
import Link from 'next/link';
import MagneticButton from './MagneticButton';

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section className="cta-section" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="cta-content">
          <h2 className="cta-title reveal-text">
            Ready to build your<br />
            <span className="title-emphasis">foundation?</span>
          </h2>
          <p className="cta-description reveal-text">
            Book a free 30-minute strategy call. No pitch, no pressure — just clarity.
          </p>
          <div className="cta-actions reveal-text">
            <MagneticButton href="mailto:hello@joshuanelson.com" className="btn-primary btn-large">
              <span>Book Strategy Call</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </MagneticButton>
          </div>
          <p className="cta-email reveal-text">
            or email <Link href="mailto:hello@joshuanelson.com">hello@joshuanelson.com</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
