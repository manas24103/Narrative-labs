import { useEffect, useState } from 'react';
import MobileGridOverlay from './MobileGridOverlay.jsx';

const NAV_ITEMS = [
  { label: 'The Idea', href: '#the-idea' },
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'Process', href: '#process' },
  { label: 'Studio', href: '#studio' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Lock page scroll while full-screen mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-dashed border-taupe">
        <div className="relative w-full pl-[52px] pr-5 sm:px-8 md:px-12 py-3.5 md:py-4 flex items-center justify-between gap-4">
          {/* Thin blush notebook margin line running cleanly through header */}
          <span aria-hidden="true" className="md:hidden pointer-events-none absolute inset-y-0 left-9 border-l border-[#DDB4CE]/85" />

          <a
            href="#top"
            className="font-label font-medium text-[12px] leading-[1.35] tracking-editorial uppercase text-[#1E1B1A] whitespace-nowrap"
          >
            NARRATIVE LABS
          </a>

          {/* Desktop Navigation (unchanged) */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-5 lg:gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-label font-medium text-[11.5px] leading-[1.3] tracking-editorial uppercase text-[#1E1B1A] whitespace-nowrap hover:opacity-65 transition-opacity"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Compact Menu Button */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
            className="md:hidden font-label font-medium text-[11px] leading-[1.3] tracking-editorial uppercase text-[#1E1B1A] border border-ink/60 bg-cream px-3 py-1.5 rounded-none cursor-pointer hover:bg-paper hover:border-ink transition-colors"
          >
            Menu
          </button>
        </div>
      </header>

      {/* Full-Screen Cream Mobile Menu Overlay (<768px only) */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="md:hidden fixed inset-0 z-[80] bg-cream flex flex-col justify-between overflow-hidden"
        >
          {/* Subtle pastel atmospheric washes in corners */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-blush/35 blur-[2px]" />
            <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-pale-aqua/45 blur-[2px]" />
            <div className="absolute top-1/2 -right-24 w-56 h-56 rounded-full bg-peach/40 blur-[2px]" />
          </div>

          <MobileGridOverlay />

          {/* Top Bar inside full-screen menu */}
          <div className="relative z-10 w-full px-7 py-3.5 border-b border-dashed border-taupe flex items-center justify-between">
            <a
              href="#top"
              onClick={() => setMenuOpen(false)}
              className="font-label font-medium text-[12px] leading-[1.35] tracking-editorial uppercase text-[#1E1B1A]"
            >
              NARRATIVE LABS
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="font-label font-medium text-[11px] leading-[1.3] tracking-editorial uppercase text-[#1E1B1A] border border-ink bg-cream px-3 py-1.5 rounded-none cursor-pointer"
            >
              Close
            </button>
          </div>

          {/* Large Serif Links */}
          <nav aria-label="Mobile Primary" className="relative z-10 flex-1 flex flex-col justify-center px-8">
            <ul className="m-0 p-0 list-none border-t border-dashed border-taupe">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.href} className="border-b border-dashed border-taupe">
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="py-5 flex items-baseline justify-between gap-4 text-ink active:opacity-60 transition-opacity"
                  >
                    <span className="font-display font-medium text-[36px] leading-[1.1] tracking-[-0.015em]">
                      {item.label}
                    </span>
                    <span className="font-label font-light text-[11px] tracking-editorial text-ink/70">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Quiet Bottom Note */}
          <div className="relative z-10 px-8 py-6 border-t border-dashed border-taupe flex items-center justify-between">
            <span className="font-label font-light text-[10px] tracking-editorial uppercase text-ink/75">
              LITERARY STUDIO
            </span>
            <span className="font-note font-semibold text-[22px] leading-none text-ink">
              writing, voice, care
            </span>
          </div>
        </div>
      )}
    </>
  );
}
