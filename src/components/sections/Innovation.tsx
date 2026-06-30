import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setScrollState } from '@/lib/scrollStore';

gsap.registerPlugin(ScrollTrigger);

export function Innovation() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: '+=130%',
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        setScrollState({
          section: 'innovation',
          zoom: 1 + progress * 1.8,
          rotation: progress * 0.4,
          exploded: 0,
          componentIndex: -1,
          displayOn: 0,
        });
      },
      onEnter: () => setScrollState({ section: 'innovation' }),
      onEnterBack: () => setScrollState({ section: 'innovation' }),
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: '+=130%',
        scrub: 1,
      },
    });

    textRefs.current.forEach((textEl, index) => {
      if (!textEl) return;
      const start = 0.1 + index * 0.25;
      const end = start + 0.35;

      tl.fromTo(
        textEl,
        { opacity: 0, y: 80, filter: 'blur(12px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.25 },
        start
      );
      tl.to(
        textEl,
        { opacity: 0, y: -60, filter: 'blur(8px)', duration: 0.2 },
        end
      );
    });

    return () => {
      tl.kill();
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="innovation"
      className="relative h-screen w-full flex items-center justify-center px-6"
    >
      <div className="relative z-10 max-w-4xl mx-auto text-center h-[40vh]">
        <div
          ref={(el) => (textRefs.current[0] = el)}
          className="absolute inset-0 flex flex-col items-center justify-center opacity-0 will-change-transform"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-brand-blue mb-4">Innovation</span>
          <h2 className="text-display-lg font-display font-semibold text-white mb-6">
            Precision in every curve.
          </h2>
          <p className="text-lg md:text-xl text-brand-gray font-light max-w-2xl mx-auto">
            Aerospace-grade materials meet artisanal craftsmanship. A device that feels as extraordinary as it performs.
          </p>
        </div>

        <div
          ref={(el) => (textRefs.current[1] = el)}
          className="absolute inset-0 flex flex-col items-center justify-center opacity-0 will-change-transform"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-brand-blue mb-4">Design</span>
          <h2 className="text-display-lg font-display font-semibold text-white mb-6">
            Sculpted by light.
          </h2>
          <p className="text-lg md:text-xl text-brand-gray font-light max-w-2xl mx-auto">
            Every surface is polished to a mirror finish. Every edge is softened to perfection.
          </p>
        </div>

        <div
          ref={(el) => (textRefs.current[2] = el)}
          className="absolute inset-0 flex flex-col items-center justify-center opacity-0 will-change-transform"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-brand-blue mb-4">Engineering</span>
          <h2 className="text-display-lg font-display font-semibold text-white mb-6">
            Stronger than it looks.
          </h2>
          <p className="text-lg md:text-xl text-brand-gray font-light max-w-2xl mx-auto">
            A titanium frame encases a ceramic shield. Built to endure the extraordinary.
          </p>
        </div>
      </div>
    </section>
  );
}
