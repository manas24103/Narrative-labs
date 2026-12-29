import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const AUDIENCES = [
  {
    role: 'Founders',
    detail: 'The decisions behind the company.',
    tab: 'bg-blush/65',
    rot: -2.4,
    offsetClass: 'ml-0 mr-5',
    zClass: 'z-[11]',
  },
  {
    role: 'Filmmakers',
    detail: 'The thinking behind the frame.',
    tab: 'bg-pale-aqua/80',
    rot: 1.9,
    offsetClass: 'ml-5 mr-0',
    zClass: 'z-[12]',
  },
  {
    role: 'Studio owners',
    detail: 'The craft behind the work.',
    tab: 'bg-peach/80',
    rot: -1.4,
    offsetClass: 'ml-1 mr-4',
    zClass: 'z-[13]',
  },
  {
    role: 'Professionals',
    detail: 'The experience behind the title.',
    tab: 'bg-[#e7dfd1]',
    rot: 2.3,
    offsetClass: 'ml-4 mr-1',
    zClass: 'z-[14]',
  },
];

export default function WhoItsFor() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, isMobile, reduceMotion } = context.conditions;
        if (reduceMotion) return;

        // Desktop staggered reveal (unchanged)
        if (isDesktop) {
          const items = Array.from(section.querySelectorAll('[data-reveal]'));
          gsap.from(items, {
            y: 16,
            opacity: 0,
            duration: 0.68,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          });
        }

        // Mobile: four overlapping index cards fan cleanly into place on scroll
        if (isMobile) {
          const headers = Array.from(section.querySelectorAll('[data-mwho-header]'));
          if (headers.length) {
            gsap.from(headers, {
              y: 14,
              opacity: 0,
              duration: 0.52,
              stagger: 0.06,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: section,
                start: 'top 82%',
                once: true,
              },
            });
          }

          const cards = Array.from(section.querySelectorAll('[data-index-card]'));
          if (cards.length) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: section.querySelector('[data-index-stack]'),
                start: 'top 82%',
                once: true,
              },
            });

            cards.forEach((card, idx) => {
              const targetRot = Number(card.getAttribute('data-rot') || 0);
              tl.fromTo(
                card,
                {
                  y: -26 * idx,
                  x: idx % 2 === 0 ? 18 : -18,
                  rotation: 0,
                  scale: 0.94,
                  opacity: 0,
                },
                {
                  y: 0,
                  x: 0,
                  rotation: targetRot,
                  scale: 1,
                  opacity: 1,
                  duration: 0.62,
                  ease: 'expo.out',
                },
                idx * 0.1
              );
            });
          }
        }
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="who-heading"
      className="relative w-full bg-cream md:border-b md:border-taupe/45 pl-[52px] pr-5 sm:px-8 md:px-12 py-12 md:py-24 overflow-clip"
    >
      <div className="relative z-10 max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-10">
        {/* Left Editorial Header */}
        <div className="md:col-span-4 flex flex-col justify-between gap-4 md:gap-6">
          <div data-reveal data-mwho-header className="flex flex-col gap-3 md:gap-4">
            <span className="font-label font-light text-[10.5px] md:text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
              06 · WHO IT&apos;S FOR
            </span>
            <h2
              id="who-heading"
              className="font-display font-medium text-ink tracking-[-0.015em] leading-[1.12] text-[clamp(30px,3.2vw,42px)]"
            >
              For people with more to say than{' '}
              <span className="font-note font-semibold text-[1.28em] leading-[0.88] inline-block">
                time
              </span>{' '}
              to write it.
            </h2>
          </div>
          <span
            data-reveal
            data-mwho-header
            className="font-note font-semibold text-[25px] leading-[1.05] text-ink"
          >
            four kinds of voice
          </span>
        </div>

        {/* Mobile: Four Overlapping Ruled Index Cards That Fan In */}
        <div data-index-stack className="md:hidden relative flex flex-col pt-2 pb-4">
          {AUDIENCES.map((item, idx) => (
            <article
              key={item.role}
              data-index-card
              data-rot={item.rot}
              style={{ transform: `rotate(${item.rot}deg)` }}
              className={`relative ${item.zClass} ${item.offsetClass} ${
                idx === 0 ? '' : '-mt-3'
              } bg-paper border border-taupe/75 shadow-[0_8px_20px_rgba(30,27,26,0.1)] will-change-transform`}
            >
              {/* Colored index-card top band */}
              <div className={`h-2 w-full ${item.tab} border-b border-taupe/45`} />
              {/* Subtle ruled notebook lines inside the card */}
              <div className="px-4 py-4 flex flex-col gap-1.5 drum-sheet-lines">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display font-medium text-[24px] leading-[1.15] text-ink">
                    {item.role}
                  </h3>
                  <span className="font-label font-light text-[10px] tracking-editorial text-ink/55">
                    0{idx + 1}
                  </span>
                </div>
                <p className="font-body font-normal text-[15px] leading-[1.5] text-ink">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Desktop: 4-Row Typographic Index (unchanged) */}
        <div className="hidden md:flex md:col-span-8 flex-col">
          {AUDIENCES.map((item, idx) => (
            <div
              key={item.role}
              data-reveal
              className={`grid grid-cols-12 gap-4 items-baseline py-6 ${
                idx === 0 ? 'border-t' : ''
              } border-b border-dashed border-taupe`}
            >
              <h3 className="col-span-4 font-display font-medium text-[clamp(24px,2.2vw,28px)] leading-[1.2] text-ink">
                {item.role}
              </h3>
              <p className="col-span-8 font-body font-normal text-[clamp(16px,1.35vw,18px)] leading-[1.55] text-ink">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
