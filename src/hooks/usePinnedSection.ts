import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePinnedSection(
  ref: React.RefObject<HTMLElement>,
  onUpdate: (progress: number) => void,
  end = '+=120%'
) {
  const onUpdateRef = useRef(onUpdate);
  onUpdateRef.current = onUpdate;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end,
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      onUpdate: (self) => onUpdateRef.current(self.progress),
    });

    return () => {
      trigger.kill();
    };
  }, [ref, end]);
}
