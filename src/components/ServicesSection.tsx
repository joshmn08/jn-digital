'use client';

import { useEffect, useRef } from 'react';

export default function ServicesSection() {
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
    <section className="services-section" id="work" ref={sectionRef}>
      <div className="container">
        <div className="section-label reveal-text">Services</div>
        <h2 className="section-title reveal-text">What I Build</h2>

        <div className="services-grid">
          {/* Main Package */}
          <div className="service-card service-main reveal-text">
            <div className="service-header">
              <span className="service-tag">Core Offering</span>
              <h3 className="service-name">Digital Foundation</h3>
              <div className="service-price">$5,000 — $7,000</div>
            </div>
            <p className="service-description">
              Everything you need to launch with a professional presence that matches your ambition.
            </p>
            <ul className="service-list">
              <li>Strategic Positioning Session</li>
              <li>Professional Website</li>
              <li>Brand Identity System</li>
              <li>Core Automation Setup</li>
              <li>Messaging Framework</li>
              <li>30-Day Launch Support</li>
            </ul>
            <div className="service-timeline">
              <span>30-day delivery</span>
            </div>
          </div>

          {/* Secondary Services */}
          <div className="service-card reveal-text">
            <div className="service-header">
              <span className="service-tag">Ongoing</span>
              <h3 className="service-name">Partnership</h3>
              <div className="service-price">$500 — $750/mo</div>
            </div>
            <p className="service-description">
              Your practice evolves. Your digital presence keeps pace.
            </p>
            <ul className="service-list">
              <li>Website updates & maintenance</li>
              <li>Monthly strategy check-in</li>
              <li>Analytics & insights</li>
              <li>Tech support</li>
            </ul>
          </div>

          <div className="service-card reveal-text">
            <div className="service-header">
              <span className="service-tag">Add-Ons</span>
              <h3 className="service-name">Expand</h3>
              <div className="service-price">À la carte</div>
            </div>
            <p className="service-description">
              Scale your infrastructure as your business grows.
            </p>
            <ul className="service-list">
              <li>Content Strategy — $1,500/mo</li>
              <li>Advanced Automation — $2-5K</li>
              <li>Email Marketing — $1,500-3K</li>
              <li>SEO Optimization — $2K+</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
