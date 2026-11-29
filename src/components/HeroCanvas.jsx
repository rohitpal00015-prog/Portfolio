import { useEffect, useRef } from 'react';

export default function HeroCanvas({ activePage = 0, reduced = false }) {
  const canvasRef = useRef(null);
  const activePageRef = useRef(activePage);

  useEffect(() => {
    activePageRef.current = activePage;
  }, [activePage]);

  useEffect(() => {
    if (reduced) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let animId = null;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let mouse = { x: -9999, y: -9999, active: false };

    // Palette interpolation
    let colorProgress = activePageRef.current === 1 ? 1 : 0;

    // High DPI Canvas resize
    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Particle setup
    const particleCount = window.innerWidth < 768 ? 24 : 45;
    const maxLineDist = window.innerWidth < 768 ? 85 : 125;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * (width || window.innerWidth),
        y: Math.random() * (height || window.innerHeight),
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.5 + 1.2,
        baseAlpha: Math.random() * 0.45 + 0.25,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        pulseOffset: Math.random() * Math.PI * 2,
        type: Math.random() > 0.4 ? 'accent' : 'secondary'
      });
    }

    // Mouse tracking on hero
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    // IntersectionObserver to pause when hero is scrolled out
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let lastTime = performance.now();

    const render = (time) => {
      animId = requestAnimationFrame(render);
      if (!isVisible) return;

      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      // Smooth color shift between Developer (0) and Wikimedia (1)
      const targetColorProgress = activePageRef.current === 1 ? 1 : 0;
      colorProgress += (targetColorProgress - colorProgress) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Primary accent color blend:
      // Page 0 (Developer): Gold (255, 196, 0)
      // Page 1 (Wikimedia): Emerald Green (0, 229, 153)
      const rAccent = Math.round(255 + (0 - 255) * colorProgress);
      const gAccent = Math.round(196 + (229 - 196) * colorProgress);
      const bAccent = Math.round(0 + (153 - 0) * colorProgress);

      // Secondary accent blend:
      // Page 0: Cyan/Blue (56, 189, 248)
      // Page 1: Mint Teal (45, 212, 191)
      const rSec = Math.round(56 + (45 - 56) * colorProgress);
      const gSec = Math.round(189 + (212 - 189) * colorProgress);
      const bSec = Math.round(248 + (191 - 248) * colorProgress);

      // Update and draw particles
      const len = particles.length;
      for (let i = 0; i < len; i++) {
        const p = particles[i];

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Bounce at boundaries
        if (p.x < 0) { p.x = 0; p.vx *= -1; }
        else if (p.x > width) { p.x = width; p.vx *= -1; }
        if (p.y < 0) { p.y = 0; p.vy *= -1; }
        else if (p.y > height) { p.y = height; p.vy *= -1; }

        // Mouse gentle repulsion
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 0) {
            const force = (130 - dist) / 130;
            p.x += (dx / dist) * force * 1.8;
            p.y += (dy / dist) * force * 1.8;
          }
        }

        // Pulse alpha
        const pulse = Math.sin(time * p.pulseSpeed + p.pulseOffset) * 0.2;
        const alpha = Math.max(0.12, Math.min(0.85, p.baseAlpha + pulse));

        // Choose color
        let colorStr = '';
        if (p.type === 'accent') {
          colorStr = `rgba(${rAccent}, ${gAccent}, ${bAccent}, ${alpha})`;
        } else {
          colorStr = `rgba(${rSec}, ${gSec}, ${bSec}, ${alpha * 0.8})`;
        }

        // Draw particle dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = colorStr;
        ctx.fill();

        // Connect nearby particles with luminous lines
        for (let j = i + 1; j < len; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxLineDist) {
            const lineAlpha = (1 - dist / maxLineDist) * 0.16 * alpha;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${rAccent}, ${gAccent}, ${bAccent}, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      observer.disconnect();
    };
  }, [reduced]);

  // Update target progress on persona flip
  useEffect(() => {
    // Canvas animation loop reads activePage smoothly
  }, [activePage]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      className="hero__canvas"
      aria-hidden="true"
    />
  );
}
