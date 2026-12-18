import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function usePageReveal(ref, reduced) {
  useEffect(() => {
    if (reduced || !ref.current) return undefined;
    const root = ref.current;
    const ctx = gsap.context(() => {
      const heroItems = root.querySelectorAll('[data-hero-reveal]');
      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          }
        );
      }

      root.querySelectorAll('[data-reveal]').forEach((node) => {
        gsap.fromTo(
          node,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: node, start: 'top 95%', once: true }
          }
        );
      });

      root.querySelectorAll('[data-reveal-group]').forEach((group) => {
        if (!group.children.length) return;
        gsap.fromTo(
          group.children,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.04,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: group, start: 'top 95%', once: true }
          }
        );
      });
    }, root);

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
    };
  }, [ref, reduced]);
}
