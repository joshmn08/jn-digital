'use client';

import { useEffect, useRef } from 'react';

export default function PrismaticBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prismMouseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Activate background after a short delay
    setTimeout(() => {
      container.classList.add('active');
    }, 300);

    // Create mouse-following prism element
    const prismMouse = document.createElement('div');
    prismMouse.className = 'prism-mouse';
    container.appendChild(prismMouse);
    prismMouseRef.current = prismMouse;

    // Get dither overlays
    const ditherSm = document.getElementById('dither-sm');
    const ditherLg = document.getElementById('dither-lg');
    const rainbowStreaks = document.querySelectorAll('.rainbow-streak');

    // Mouse tracking variables
    let mouseX = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
    let mouseY = typeof window !== 'undefined' ? window.innerHeight / 2 : 0;
    let currentX = mouseX;
    let currentY = mouseY;
    let ditherX = 0;
    let ditherY = 0;

    // Pulse variables
    let pulseTime = 0;
    const pulseSpeed = 0.025;

    // Track mouse position
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    let animationId: number;

    function animatePrism() {
      // Smooth interpolation (easing)
      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;

      if (prismMouseRef.current) {
        prismMouseRef.current.style.left = currentX + 'px';
        prismMouseRef.current.style.top = currentY + 'px';
      }

      // Dither mouse interaction
      const targetDitherX = (mouseX - window.innerWidth / 2) * 0.03;
      const targetDitherY = (mouseY - window.innerHeight / 2) * 0.03;
      ditherX += (targetDitherX - ditherX) * 0.06;
      ditherY += (targetDitherY - ditherY) * 0.06;

      if (ditherSm) {
        ditherSm.style.transform = `translate(${ditherX * 1.5}px, ${ditherY * 1.5}px)`;
      }
      if (ditherLg) {
        ditherLg.style.transform = `translate(${-ditherX * 2}px, ${-ditherY * 2}px)`;
      }

      // Rainbow brightness pulse
      pulseTime += pulseSpeed;

      // Move prism elements based on mouse
      const prism1 = document.querySelector('.prism-1') as HTMLElement;
      const prism2 = document.querySelector('.prism-2') as HTMLElement;
      const prism3 = document.querySelector('.prism-3') as HTMLElement;

      if (prism1 && prism2 && prism3) {
        const moveX = (mouseX - window.innerWidth / 2) * 0.02;
        const moveY = (mouseY - window.innerHeight / 2) * 0.02;

        prism1.style.transform = `translate(${moveX * 0.5}px, ${moveY * 0.5}px)`;
        prism2.style.transform = `translate(${-moveX * 0.3}px, ${-moveY * 0.3}px)`;
        prism3.style.transform = `translate(${moveX * 0.4}px, ${-moveY * 0.2}px)`;
      }

      // Move rainbow streaks subtly with mouse + apply pulse
      rainbowStreaks.forEach((streak, index) => {
        const factor = (index + 1) * 0.015;
        const rotations = [-30, 55, -50];
        const rotateBase = rotations[index] || -30;
        const moveX = (mouseX - window.innerWidth / 2) * factor;
        const moveY = (mouseY - window.innerHeight / 2) * factor;

        const el = streak as HTMLElement;
        el.style.transform = `rotate(${rotateBase}deg) translate(${moveX}px, ${moveY}px)`;

        // Dramatic pulse
        const phaseOffset = index * 1.2;
        const pulseValue = 0.5 + Math.sin(pulseTime + phaseOffset) * 0.5;
        const blurValue = 35 + Math.sin(pulseTime + phaseOffset) * 10;

        el.style.opacity = String(pulseValue);
        el.style.filter = `blur(${blurValue}px)`;
      });

      animationId = requestAnimationFrame(animatePrism);
    }

    animatePrism();

    // Hide mouse prism when cursor leaves window
    const handleMouseLeave = () => {
      if (prismMouseRef.current) {
        prismMouseRef.current.style.opacity = '0';
      }
    };

    const handleMouseEnter = () => {
      if (prismMouseRef.current) {
        prismMouseRef.current.style.opacity = '1';
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Parallax fade for background on scroll
    const handleScroll = () => {
      const scrollY = window.pageYOffset;
      const windowHeight = window.innerHeight;
      const opacity = Math.max(0, 1 - (scrollY / windowHeight) * 0.8);
      if (container) {
        container.style.opacity = String(opacity);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Cleanup
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationId);
      if (prismMouse && prismMouse.parentNode) {
        prismMouse.parentNode.removeChild(prismMouse);
      }
    };
  }, []);

  return (
    <div className="hero-bg" id="hero-bg" ref={containerRef}>
      <div className="prism-gradient prism-1"></div>
      <div className="prism-gradient prism-2"></div>
      <div className="prism-gradient prism-3"></div>
      <div className="rainbow-streak" style={{ top: '0%', left: '50%' }}></div>
      <div className="rainbow-streak" style={{ top: '30%', left: '10%', transform: 'rotate(55deg)' }}></div>
      <div className="rainbow-streak" style={{ top: '50%', left: '75%', transform: 'rotate(-50deg)' }}></div>
      <div className="dither-overlay" id="dither-sm"></div>
      <div className="dither-overlay-lg" id="dither-lg"></div>
      <div className="scanlines"></div>
      <div className="grain-overlay"></div>
    </div>
  );
}
