import { useEffect, useRef } from 'react';

interface ParallaxState {
  x: number;
  y: number;
}

export const mouseParallax: ParallaxState = { x: 0, y: 0 };

export function useMouseParallax(intensity: number = 1) {
  const ref = useRef<ParallaxState>({ x: 0, y: 0 });

  useEffect(() => {
    let rafId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2 * intensity;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2 * intensity;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      ref.current.x = currentX;
      ref.current.y = currentY;
      mouseParallax.x = currentX;
      mouseParallax.y = currentY;

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [intensity]);

  return ref;
}