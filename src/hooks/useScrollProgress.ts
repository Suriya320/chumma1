import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollProgress(
  trigger: React.RefObject<HTMLElement>,
  onUpdate: (progress: number) => void
) {
  const progressRef = useRef(0);

  useEffect(() => {
    const element = trigger.current;
    if (!element) return;

    const scrollTrigger = ScrollTrigger.create({
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        onUpdate(self.progress);
      },
    });

    return () => {
      scrollTrigger.kill();
    };
  }, [trigger, onUpdate]);

  return progressRef;
}