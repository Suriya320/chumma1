import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setScrollState } from '@/lib/scrollStore';
import { PHONE_COLORS } from '@/lib/phoneConfig';

gsap.registerPlugin(ScrollTrigger);

export function Display() {
  const sectionRef = useRef<HTMLElement>(null);
  const colorsRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const colorDotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: '+=180%',
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        let colorIndex: number;
        let displayOn: number;
        let rotation: number;

        if (progress < 0.6) {
          colorIndex = Math.min(
            Math.floor(progress * PHONE_COLORS.length * 1.5),
            PHONE_COLORS.length - 1
          );
          displayOn = 0;
          rotation = progress * 0.8;
        } else {
          colorIndex = PHONE_COLORS.length - 1;
          displayOn = (progress - 0.6) / 0.4;
          rotation = 0.6 * (1 - displayOn);
        }

        setScrollState({
          section: 'display',
          zoom: 2.5,
          rotation,
          exploded: 0,
          componentIndex: -1,
          colorIndex,
          displayOn,
        });
      },
      onEnter: () => setScrollState({ section: 'display' }),
      onEnterBack: () => setScrollState({ section: 'display' }),
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: '+=180%',
        scrub: 1,
      },
    });

    tl.fromTo(
      colorsRef.current,
      { opacity: 0, y: 80, filter: 'blur(12px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.25 },
      0.05
    );
    tl.to(
      colorsRef.current,
      { opacity: 0, y: -60, filter: 'blur(8px)', duration: 0.15 },
      0.55
    );

    tl.fromTo(
      screenRef.current,
      { opacity: 0, y: 80, filter: 'blur(12px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.25 },
      0.65
    );
    tl.to(
      screenRef.current,
      { opacity: 0, y: -60, filter: 'blur(8px)', duration: 0.15 },
      0.95
    );

    tl.fromTo(
      colorDotsRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.2 },
      0.1
    );
    tl.to(
      colorDotsRef.current,
      { opacity: 0, scale: 0.9, duration: 0.15 },
      0.55
    );

    return () => {
      tl.kill();
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="display"
      className="relative h-screen w-full flex items-center justify-center px-6"
    >
      <div className="relative z-10 max-w-4xl mx-auto text-center h-[40vh]">
        <div
          ref={colorsRef}
          className="absolute inset-0 flex flex-col items-center justify-center opacity-0 will-change-transform"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-brand-blue mb-4">Finishes</span>
          <h2 className="text-display-lg font-display font-semibold text-white mb-6">
            Four colors. Infinite style.
          </h2>
          <p className="text-lg md:text-xl text-brand-gray font-light max-w-2xl mx-auto mb-8">
            From obsidian black to raw titanium. Each finish catches the light differently.
          </p>
          <div ref={colorDotsRef} className="flex items-center gap-4 opacity-0">
            {PHONE_COLORS.map((color) => (
              <div key={color.name} className="flex flex-col items-center gap-2">
                <div
                  className="w-10 h-10 rounded-full border border-white/20 shadow-lg"
                  style={{ backgroundColor: color.frame }}
                />
                <span className="text-xs text-brand-gray">{color.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div
          ref={screenRef}
          className="absolute inset-0 flex flex-col items-center justify-center opacity-0 will-change-transform"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-brand-blue mb-4">Display</span>
          <h2 className="text-display-lg font-display font-semibold text-white mb-6">
            The screen comes alive.
          </h2>
          <p className="text-lg md:text-xl text-brand-gray font-light max-w-2xl mx-auto">
            A Super Retina XDR display with ProMotion. 120Hz of liquid smoothness.
          </p>
        </div>
      </div>
    </section>
  );
}
