import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setScrollState } from '@/lib/scrollStore';
import { PHONE_COMPONENTS, getPhoneComponent, type PhoneComponent } from '@/lib/phoneConfig';

gsap.registerPlugin(ScrollTrigger);

export function Performance() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const componentRef = useRef<HTMLDivElement>(null);
  const [activeComponent, setActiveComponent] = useState<PhoneComponent | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: '+=200%',
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        let exploded: number;
        let componentIndex: number;

        if (progress < 0.5) {
          exploded = progress * 2;
          componentIndex = -1;
          setActiveComponent(null);
        } else {
          exploded = 1;
          const componentProgress = (progress - 0.5) * 2;
          componentIndex = Math.min(
            Math.floor(componentProgress * PHONE_COMPONENTS.length),
            PHONE_COMPONENTS.length - 1
          );
          setActiveComponent(getPhoneComponent(componentIndex));
        }

        setScrollState({
          section: 'performance',
          zoom: 2.6,
          rotation: 0.2,
          exploded,
          componentIndex,
          displayOn: 0,
        });
      },
      onEnter: () => setScrollState({ section: 'performance' }),
      onEnterBack: () => setScrollState({ section: 'performance' }),
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: '+=200%',
        scrub: 1,
      },
    });

    tl.fromTo(
      introRef.current,
      { opacity: 0, y: 80, filter: 'blur(12px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.2 },
      0.05
    );
    tl.to(
      introRef.current,
      { opacity: 0, y: -60, filter: 'blur(8px)', duration: 0.15 },
      0.45
    );

    tl.fromTo(
      componentRef.current,
      { opacity: 0, y: 80, filter: 'blur(12px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.2 },
      0.55
    );
    tl.to(
      componentRef.current,
      { opacity: 0, y: -60, filter: 'blur(8px)', duration: 0.15 },
      0.95
    );

    return () => {
      tl.kill();
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="performance"
      className="relative h-screen w-full flex items-center justify-center px-6"
    >
      <div className="relative z-10 max-w-4xl mx-auto text-center h-[40vh]">
        <div
          ref={introRef}
          className="absolute inset-0 flex flex-col items-center justify-center opacity-0 will-change-transform"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-brand-blue mb-4">Performance</span>
          <h2 className="text-display-lg font-display font-semibold text-white mb-6">
            See what's inside.
          </h2>
          <p className="text-lg md:text-xl text-brand-gray font-light max-w-2xl mx-auto">
            An exploded view reveals every masterpiece of engineering working in harmony.
          </p>
        </div>

        <div
          ref={componentRef}
          className="absolute inset-0 flex flex-col items-center justify-center opacity-0 will-change-transform"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-brand-blue mb-4">Components</span>
          <h2 className="text-display-md font-display font-semibold text-white mb-4">
            Every part, a breakthrough.
          </h2>

          {activeComponent ? (
            <div className="transition-all duration-500">
              <h3 className="text-2xl md:text-3xl font-display font-medium text-white mb-3">
                {activeComponent.label}
              </h3>
              <p className="text-base md:text-lg text-brand-gray font-light max-w-xl mx-auto">
                {activeComponent.description}
              </p>
            </div>
          ) : (
            <p className="text-base md:text-lg text-brand-gray font-light max-w-xl mx-auto">
              Scroll to explore each component as it illuminates in stunning detail.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
