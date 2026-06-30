import { AnimatedText } from '@/components/ui/AnimatedText';

const FOOTER_LINKS = [
  {
    title: 'Product',
    links: ['Overview', 'Design', 'Display', 'Camera', 'Performance'],
  },
  {
    title: 'Experience',
    links: ['AI Features', 'Battery', 'iOS', 'Accessories', 'Trade In'],
  },
  {
    title: 'Support',
    links: ['Contact', 'Service', 'Warranty', 'Manuals', 'Community'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Press', 'Sustainability', 'Investors'],
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 bg-surface border-t border-white/5 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-brand-gray hover:text-white transition-colors duration-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-white/5">
          <AnimatedText as="p" className="text-2xl font-display font-semibold text-white">
            AURA
          </AnimatedText>
          <div className="flex items-center gap-6 text-sm text-brand-gray">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
          </div>
          <p className="text-sm text-brand-gray">© 2026 AURA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
