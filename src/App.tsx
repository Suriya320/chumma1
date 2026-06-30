import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useMouseParallax } from '@/hooks/useMouseParallax';
import { GlassNav } from '@/components/ui/GlassNav';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Scene } from '@/components/3d/Scene';
import { Hero } from '@/components/sections/Hero';
import { Innovation } from '@/components/sections/Innovation';
import { Performance } from '@/components/sections/Performance';
import { Camera } from '@/components/sections/Camera';
import { Battery } from '@/components/sections/Battery';
import { Display } from '@/components/sections/Display';
import { AIFeatures } from '@/components/sections/AIFeatures';
import { CTA } from '@/components/sections/CTA';
import { Footer } from '@/components/sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useMouseParallax(1);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background noise">
      <GlassNav />
      <ProgressBar />

      {/* Fixed 3D Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 8], fov: 45 }}
            dpr={[1, 2]}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            style={{ background: 'transparent' }}
          >
            <Scene />
          </Canvas>
        </Suspense>
      </div>

      {/* Scrollable Content */}
      <main className="relative z-10">
        <Hero />
        <Innovation />
        <Performance />
        <Camera />
        <Battery />
        <Display />
        <AIFeatures />
        <CTA />
        <Footer />
      </main>
    </div>
  );
}