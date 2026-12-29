import { useEffect, useState } from 'react';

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
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-dashed border-taupe">
      <div className="w-full px-5 sm:px-8 md:px-12 py-4 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="font-label font-light text-[12px] leading-[1.35] tracking-editorial uppercase text-ink whitespace-nowrap"
        >
          NARRATIVE LABS
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-5 lg:gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink whitespace-nowrap hover:opacity-70 transition-opacity"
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
          onClick={() => setMenuOpen((open) => !open)}
          className="md:hidden font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink border border-taupe bg-cream px-3 py-1.5 rounded-none cursor-pointer hover:bg-paper hover:border-ink transition-colors"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile Collapsible Navigation */}
      <nav
        id="mobile-menu"
        aria-label="Mobile Primary"
        className={`${menuOpen ? 'flex' : 'hidden'} md:hidden border-t border-dashed border-taupe bg-cream px-5 sm:px-8 py-4 flex-col gap-3`}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink py-1"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
