import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const AUDIENCES = [
  { role: 'Founders', detail: 'The decisions behind the company.' },
  { role: 'Filmmakers', detail: 'The thinking behind the frame.' },
  { role: 'Studio owners', detail: 'The craft behind the work.' },
  { role: 'Professionals', detail: 'The experience behind the title.' },
];

export default function WhoItsFor() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add({ reduceMotion: '(prefers-reduced-motion: reduce)' }, (context) => {
      if (context.conditions.reduceMotion) return;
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
    }, section);

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="who-heading"
      className="relative w-full bg-cream border-b border-taupe/45 px-5 sm:px-8 md:px-12 py-14 md:py-24 overflow-clip"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-10">
        {/* Left Editorial Header */}
        <div className="md:col-span-4 flex flex-col justify-between gap-6">
          <div data-reveal className="flex flex-col gap-4">
            <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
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
            className="font-note font-semibold text-[25px] leading-[1.05] text-ink"
          >
            four kinds of voice
          </span>
        </div>

        {/* Right 4-Row Typographic Index */}
        <div className="md:col-span-8 flex flex-col">
          {AUDIENCES.map((item, idx) => (
            <div
              key={item.role}
              data-reveal
              className={`grid grid-cols-1 md:grid-cols-12 gap-1 md:gap-4 items-baseline py-6 ${
                idx === 0 ? 'border-t' : ''
              } border-b border-dashed border-taupe`}
            >
              <h3 className="md:col-span-4 font-display font-medium text-[clamp(24px,2.2vw,28px)] leading-[1.2] text-ink">
                {item.role}
              </h3>
              <p className="md:col-span-8 font-body font-normal text-[clamp(16px,1.35vw,18px)] leading-[1.55] text-ink">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
