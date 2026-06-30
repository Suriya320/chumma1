import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setScrollState } from '@/lib/scrollStore';

gsap.registerPlugin(ScrollTrigger);

export function Battery() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: '+=150%',
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        let exploded: number;
        let componentIndex: number;

        if (progress < 0.6) {
          exploded = 1;
          componentIndex = 1;
        } else {
          const reassembleProgress = (progress - 0.6) / 0.4;
          exploded = 1 - reassembleProgress;
          componentIndex = -1;
        }

        setScrollState({
          section: 'battery',
          zoom: 2.8,
          rotation: 0.1,
          exploded,
          componentIndex,
          displayOn: 0,
        });
      },
      onEnter: () => setScrollState({ section: 'battery' }),
      onEnterBack: () => setScrollState({ section: 'battery' }),
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: '+=150%',
        scrub: 1,
      },
    });

    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 80, filter: 'blur(12px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.3 },
      0.1
    );
    tl.to(
      textRef.current,
      { opacity: 0, y: -60, filter: 'blur(8px)', duration: 0.2 },
      0.75
    );

    return () => {
      tl.kill();
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="battery"
      className="relative h-screen w-full flex items-center justify-center px-6"
    >
      <div
        ref={textRef}
        className="relative z-10 max-w-4xl mx-auto text-center opacity-0 will-change-transform"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-brand-blue mb-4">Battery</span>
        <h2 className="text-display-lg font-display font-semibold text-white mb-6">
          All-day power.
        </h2>
        <p className="text-lg md:text-xl text-brand-gray font-light max-w-2xl mx-auto">
          Intelligent power management and a larger cell keep you going from morning to night.
        </p>
      </div>
    </section>
  );
}
