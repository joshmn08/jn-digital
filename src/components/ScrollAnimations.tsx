'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useScrollAnimations() {
  useEffect(() => {
    // Wait for DOM to be ready
    const ctx = gsap.context(() => {

      // Animate all reveal-text elements
      gsap.utils.toArray('.reveal-text').forEach((el: any) => {
        gsap.fromTo(el,
          {
            opacity: 0,
            y: 60,
            filter: 'blur(10px)',
          },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              end: 'top 50%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Problem items - stagger from left
      gsap.utils.toArray('.problem-item').forEach((el: any, i: number) => {
        gsap.fromTo(el,
          {
            opacity: 0,
            x: -100,
            rotateY: -15,
          },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 0.8,
            delay: i * 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
            },
          }
        );
      });

      // Service cards - scale up with stagger
      gsap.utils.toArray('.service-card').forEach((el: any, i: number) => {
        gsap.fromTo(el,
          {
            opacity: 0,
            scale: 0.8,
            y: 80,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.1,
            ease: 'back.out(1.2)',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            },
          }
        );
      });

      // Process steps - draw in the line
      gsap.utils.toArray('.process-step').forEach((el: any, i: number) => {
        const line = el.querySelector('.step-line');
        const content = el.querySelector('.step-content');
        const number = el.querySelector('.step-number');

        // Animate the step number
        gsap.fromTo(number,
          { scale: 0, rotation: -180 },
          {
            scale: 1,
            rotation: 0,
            duration: 0.6,
            delay: i * 0.2,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
            },
          }
        );

        // Animate the content
        gsap.fromTo(content,
          { opacity: 0, x: 50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            delay: i * 0.2 + 0.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
            },
          }
        );

        // Animate the line growing
        if (line) {
          gsap.fromTo(line,
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: 0.8,
              delay: i * 0.2 + 0.3,
              ease: 'power2.inOut',
              transformOrigin: 'top',
              scrollTrigger: {
                trigger: el,
                start: 'top 80%',
              },
            }
          );
        }
      });

      // Why items - fade in from right with stagger
      gsap.utils.toArray('.why-item').forEach((el: any, i: number) => {
        gsap.fromTo(el,
          {
            opacity: 0,
            x: 60,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            delay: i * 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            },
          }
        );
      });

      // Testimonial - special reveal
      const testimonial = document.querySelector('.testimonial');
      if (testimonial) {
        gsap.fromTo(testimonial,
          {
            opacity: 0,
            scale: 0.9,
            y: 40,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: testimonial,
              start: 'top 75%',
            },
          }
        );
      }

      // CTA section - dramatic entrance
      const ctaTitle = document.querySelector('.cta-title');
      if (ctaTitle) {
        gsap.fromTo(ctaTitle,
          {
            opacity: 0,
            y: 100,
            scale: 0.8,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: ctaTitle,
              start: 'top 80%',
            },
          }
        );
      }

      // Statement section - words reveal
      const statement = document.querySelector('.statement');
      if (statement) {
        gsap.fromTo(statement,
          {
            opacity: 0,
            letterSpacing: '0.3em',
          },
          {
            opacity: 1,
            letterSpacing: 'normal',
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statement,
              start: 'top 75%',
            },
          }
        );
      }

    });

    return () => ctx.revert();
  }, []);
}

export default function ScrollAnimations() {
  useScrollAnimations();
  return null;
}
