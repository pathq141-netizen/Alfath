'use client';

import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


/**
 * Scroll-driven motion is deliberately reversible. `scrub` binds the timeline
 * to scroll progress, so travelling upward rewinds the reveal instead of
 * leaving content in a permanently revealed state. The toggleActions setting
 * keeps the intended re-entry policy explicit for non-scrub fallbacks.
 */
export function ScrollMotion() {
  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { y: 44, autoAlpha: 0, filter: 'blur(7px)' },
          {
            y: 0,
            autoAlpha: 1,
            filter: 'blur(0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top 92%',
              end: 'top 52%',
              scrub: 0.72,
              toggleActions: 'restart none restart reverse',
              invalidateOnRefresh: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((element) => {
        const characters = element.querySelectorAll<HTMLElement>('.split-char');
        gsap.fromTo(
          characters,
          { yPercent: 115, rotateX: -48, autoAlpha: 0 },
          {
            yPercent: 0,
            rotateX: 0,
            autoAlpha: 1,
            stagger: 0.018,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top 92%',
              end: 'top 46%',
              scrub: 0.8,
              toggleActions: 'restart none restart reverse',
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-image-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: 'inset(0 0 0 100%)', scale: 1.045 },
          {
            clipPath: 'inset(0 0 0 0%)',
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              end: 'top 36%',
              scrub: 0.9,
              toggleActions: 'restart none restart reverse',
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-draw-line]').forEach((element) => {
        gsap.fromTo(
          element,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top 92%',
              end: 'top 55%',
              scrub: 0.55,
              toggleActions: 'restart none restart reverse',
            },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh, { once: true });
    const refreshId = window.setTimeout(refresh, 500);

    return () => {
      window.removeEventListener('load', refresh);
      window.clearTimeout(refreshId);
      context.revert();
    };
  }, []);

  return null;
}
