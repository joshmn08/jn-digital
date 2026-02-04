'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.pageYOffset > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`} id="nav">
      <Link href="#" className="nav-logo">
        JN<span className="logo-dot"></span>
      </Link>
      <div className="nav-links">
        <Link href="#work">Work</Link>
        <Link href="#process">Process</Link>
        <Link href="#about">About</Link>
      </div>
      <Link href="#contact" className="nav-cta">Let&apos;s Talk</Link>
    </nav>
  );
}
