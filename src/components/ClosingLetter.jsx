import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

// Replace CONTACT_LINK_PLACEHOLDER with Ritwika's real contact link (mailto:, Calendly, LinkedIn, etc.)
// or set VITE_CONTACT_URL in your hosting environment variables.
const CONTACT_LINK_PLACEHOLDER = import.meta.env.VITE_CONTACT_URL || '#contact-placeholder';

export default function ClosingLetter() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add({ reduceMotion: '(prefers-reduced-motion: reduce)' }, (context) => {
      if (context.conditions.reduceMotion) return;
      const items = Array.from(section.querySelectorAll('[data-reveal]'));
      gsap.from(items, {
        y: 18,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });
    }, section);

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="closing-heading"
      className="relative w-full pastel-wash px-5 sm:px-8 md:px-12 py-16 md:py-24 flex items-center justify-center overflow-clip"
    >
      {/* Large Translucent Pastel Circles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blush/35" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-pale-aqua/45" />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-peach/40" />
      </div>

      {/* Signed Paper Letter Sheet */}
      <div className="relative z-10 w-full max-w-3xl bg-paper border border-taupe p-6 sm:p-10 md:p-16 lg:p-20 flex flex-col gap-6 md:gap-7">
        <span
          data-reveal
          className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink"
        >
          11 · CLOSING LETTER
        </span>

        <h2
          id="closing-heading"
          data-reveal
          className="font-display font-medium text-ink tracking-[-0.02em] leading-[1.06] text-[clamp(32px,4.5vw,60px)]"
        >
          What have you not said{' '}
          <span className="font-note font-semibold text-[1.22em] leading-[0.88] inline-block">
            yet?
          </span>
        </h2>

        <p
          data-reveal
          className="font-body font-normal text-[clamp(16px,1.35vw,18px)] leading-[1.6] text-ink max-w-[52ch]"
        >
          Start with one story. We will find the words together.
        </p>

        <div
          data-reveal
          className="pt-6 border-t border-dashed border-taupe flex flex-col sm:flex-row sm:items-end justify-between gap-6"
        >
          <div className="flex flex-col">
            <span className="font-note font-semibold text-[32px] leading-[1.05] text-ink">
              Narrative Labs
            </span>
            <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink mt-1">
              SIGNED
            </span>
          </div>

          <a
            href={CONTACT_LINK_PLACEHOLDER}
            data-contact-placeholder="[her contact link]"
            className="font-label font-light text-[12px] leading-[1.35] tracking-editorial uppercase border border-ink bg-cream text-ink px-8 py-4 rounded-none hover:bg-pale-aqua/55 transition-colors text-center"
          >
            Start a conversation
          </a>
        </div>
      </div>
    </section>
  );
}
