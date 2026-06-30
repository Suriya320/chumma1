import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Innovation', href: '#innovation' },
  { label: 'Performance', href: '#performance' },
  { label: 'Camera', href: '#camera' },
  { label: 'Battery', href: '#battery' },
  { label: 'Display', href: '#display' },
  { label: 'AI', href: '#ai' },
];

export function GlassNav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);
      setHidden(currentScrollY > lastScrollY && currentScrollY > 200);
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-6'}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-strong rounded-full px-4 sm:px-6 py-3 flex items-center justify-between">
          <a href="#" className="text-lg sm:text-xl font-semibold tracking-tight text-white">
            AURA
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-brand-gray hover:text-white transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <a
            href="#cta"
            className="text-sm bg-white text-black hover:bg-brand-gray px-4 sm:px-5 py-2 rounded-full transition-colors duration-300 font-medium"
          >
            Pre-order
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
