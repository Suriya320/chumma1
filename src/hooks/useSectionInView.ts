import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSectionInView(
  ref: React.RefObject<HTMLElement>,
  onEnter: () => void,
  onLeave?: () => void
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 60%',
      end: 'bottom 40%',
      onEnter,
      onEnterBack: onEnter,
      onLeave,
      onLeaveBack: onLeave,
    });

    return () => {
      trigger.kill();
    };
  }, [ref, onEnter, onLeave]);
}
