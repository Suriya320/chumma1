import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setScrollState } from '@/lib/scrollStore';

gsap.registerPlugin(ScrollTrigger);

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: '+=100%',
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        setScrollState({
          section: 'cta',
          zoom: 1.5 + progress * 0.5,
          rotation: 0,
          exploded: 0,
          componentIndex: -1,
          displayOn: 1,
        });
      },
      onEnter: () => setScrollState({ section: 'cta' }),
      onEnterBack: () => setScrollState({ section: 'cta' }),
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: '+=100%',
        scrub: 1,
      },
    });

    const elements = contentRef.current?.children;
    if (elements) {
      tl.fromTo(
        elements,
        { opacity: 0, y: 80, filter: 'blur(12px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.35, stagger: 0.08 },
        0.1
      );
      tl.to(
        elements,
        { opacity: 0, y: -60, filter: 'blur(8px)', duration: 0.2, stagger: 0.05 },
        0.75
      );
    }

    return () => {
      tl.kill();
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative h-screen w-full flex items-center justify-center px-6"
    >
      <div
        ref={contentRef}
        className="relative z-10 max-w-4xl mx-auto text-center opacity-0 will-change-transform"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-brand-blue mb-4 inline-block">
          Available Now
        </span>
        <h2 className="text-display-xl font-display font-semibold text-gradient mb-6">
          AURA.
        </h2>
        <p className="text-xl md:text-2xl text-brand-gray font-light max-w-2xl mx-auto mb-10">
          The future of smartphone technology is in your hands.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="bg-white text-black px-10 py-4 rounded-full text-base font-medium hover:bg-brand-gray transition-colors duration-300"
          >
            Pre-order now
          </a>
          <a
            href="#"
            className="glass text-white px-10 py-4 rounded-full text-base font-medium hover:bg-white/10 transition-colors duration-300"
          >
            Watch the film
          </a>
        </div>
      </div>
    </section>
  );
}
