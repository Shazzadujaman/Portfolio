'use client';

import { useEffect, useRef, useCallback } from 'react';

// ─── Particle Configuration ─────────────────────────────────────────────────
const PARTICLE_COUNT_MIN = 50;
const PARTICLE_COUNT_MAX = 80;
const PARTICLE_SIZE_MIN = 2;
const PARTICLE_SIZE_MAX = 3;
const CONNECTION_DISTANCE = 150;
const MOUSE_REPEL_DISTANCE = 120;
const MOUSE_REPEL_FORCE = 0.8;
const BASE_SPEED = 0.3;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  /** Original velocity for restoring after mouse interaction */
  baseVx: number;
  baseVy: number;
}

/**
 * ParticleBackground
 *
 * Renders a full-screen canvas behind all content with floating particles
 * that connect with lines when near each other. Particles gently repel
 * from the mouse cursor for subtle interactivity.
 */
export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const animationFrameRef = useRef<number>(0);
  const prefersReducedMotion = useRef(false);

  // ─── Initialize particles with random positions & velocities ────────────
  const initParticles = useCallback((width: number, height: number) => {
    const count =
      PARTICLE_COUNT_MIN +
      Math.floor(Math.random() * (PARTICLE_COUNT_MAX - PARTICLE_COUNT_MIN));

    particlesRef.current = Array.from({ length: count }, () => {
      const vx = (Math.random() - 0.5) * BASE_SPEED;
      const vy = (Math.random() - 0.5) * BASE_SPEED;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx,
        vy,
        baseVx: vx,
        baseVy: vy,
        size:
          PARTICLE_SIZE_MIN +
          Math.random() * (PARTICLE_SIZE_MAX - PARTICLE_SIZE_MIN),
        // Semi-transparent for a softer look
        opacity: 0.2 + Math.random() * 0.5,
      };
    });
  }, []);

  // ─── Main animation loop ───────────────────────────────────────────────
  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const mouse = mouseRef.current;
    const particles = particlesRef.current;

    // Clear canvas each frame
    ctx.clearRect(0, 0, width, height);

    // Update & draw each particle
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // ── Mouse repulsion (skip if reduced motion) ──
      if (!prefersReducedMotion.current) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MOUSE_REPEL_DISTANCE && dist > 0) {
          const force =
            ((MOUSE_REPEL_DISTANCE - dist) / MOUSE_REPEL_DISTANCE) *
            MOUSE_REPEL_FORCE;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }

      // Gradually restore to base velocity (damping)
      p.vx += (p.baseVx - p.vx) * 0.02;
      p.vy += (p.baseVy - p.vy) * 0.02;

      // Move the particle
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around screen edges
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      // ── Draw particle (white/blue dot) ──
      const gradient = ctx.createRadialGradient(
        p.x, p.y, 0,
        p.x, p.y, p.size
      );
      gradient.addColorStop(0, `rgba(147, 197, 253, ${p.opacity})`); // blue-300
      gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // ── Draw connection lines to nearby particles ──
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONNECTION_DISTANCE) {
          // Fade line opacity based on distance
          const lineOpacity =
            (1 - dist / CONNECTION_DISTANCE) * 0.15;

          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(147, 197, 253, ${lineOpacity})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    animationFrameRef.current = requestAnimationFrame(animate);
  }, []);

  // ─── Setup: canvas sizing, event listeners, animation start ────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Respect prefers-reduced-motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotion.current = motionQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion.current = e.matches;
    };
    motionQuery.addEventListener('change', handleMotionChange);

    // If user prefers reduced motion, show static particles only
    // (still render one frame but don't animate)

    // Size canvas to window
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(dpr, dpr);

      // Re-initialize particles on resize
      initParticles(window.innerWidth, window.innerHeight);
    };

    // Track mouse position
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Start animation loop
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      motionQuery.removeEventListener('change', handleMotionChange);
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, [initParticles, animate]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
