import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setScrollState } from '@/lib/scrollStore';

gsap.registerPlugin(ScrollTrigger);

export function AIFeatures() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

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
          section: 'ai',
          zoom: 2.4,
          rotation: Math.sin(progress * Math.PI) * 0.5,
          exploded: 0.3,
          componentIndex: 4,
          displayOn: 1,
        });
      },
      onEnter: () => setScrollState({ section: 'ai' }),
      onEnterBack: () => setScrollState({ section: 'ai' }),
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: '+=130%',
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
      0.7
    );

    return () => {
      tl.kill();
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ai"
      className="relative h-screen w-full flex items-center justify-center px-6"
    >
      <div
        ref={textRef}
        className="relative z-10 max-w-4xl mx-auto text-center opacity-0 will-change-transform"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-brand-blue mb-4">Intelligence</span>
        <h2 className="text-display-lg font-display font-semibold text-white mb-6">
          AI that understands you.
        </h2>
        <p className="text-lg md:text-xl text-brand-gray font-light max-w-2xl mx-auto">
          The Neural Engine powers real-time machine learning. From photography to privacy, everything gets smarter.
        </p>
      </div>
    </section>
  );
}
