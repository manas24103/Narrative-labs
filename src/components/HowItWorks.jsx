import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const STEPS = [
  { num: '01', title: 'Listen', body: 'Conversations about how you think and speak.' },
  { num: '02', title: 'Discover', body: 'We find the experiences and beliefs worth telling.' },
  { num: '03', title: 'Write', body: 'Drafts in your voice, refined with you.' },
];

export default function HowItWorks() {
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
            duration: 0.7,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          });
        }

        // Mobile: dashed rows reveal one at a time
        if (isMobile) {
          const headers = Array.from(section.querySelectorAll('[data-reveal="header"]'));
          if (headers.length) {
            gsap.from(headers, {
              y: 14,
              opacity: 0,
              duration: 0.55,
              stagger: 0.07,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: section,
                start: 'top 84%',
                once: true,
              },
            });
          }

          const rows = Array.from(section.querySelectorAll('[data-row-reveal]'));
          rows.forEach((row) => {
            gsap.from(row, {
              y: 16,
              opacity: 0,
              duration: 0.5,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: row,
                start: 'top 88%',
                once: true,
              },
            });
          });
        }
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="relative w-full scroll-mt-14 bg-cream md:border-b md:border-dashed md:border-taupe overflow-clip"
    >
      {/* Top Header Strip */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-y-2 md:gap-y-3 border-b border-dashed border-taupe pl-[52px] pr-5 sm:px-8 md:px-12 py-8 md:py-10 items-baseline">
        <div data-reveal="header" className="md:col-span-3">
          <span className="font-label font-light text-[10.5px] md:text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
            07 · HOW IT WORKS
          </span>
        </div>
        <div data-reveal="header" className="md:col-span-6">
          <h2
            id="process-heading"
            className="font-display font-medium text-ink tracking-[-0.02em] leading-[1.06] text-[clamp(32px,4.5vw,60px)]"
          >
            First we{' '}
            <span className="font-note font-semibold text-[1.22em] leading-[0.88] inline-block">
              listen.
            </span>
          </h2>
        </div>
        <div data-reveal="header" className="md:col-span-3 md:text-right">
          <span className="font-note font-semibold text-[25px] leading-[1.05] text-ink">
            three quiet steps
          </span>
        </div>
      </div>

      {/* 3-Column Proof-Sheet Strip (becomes clean dashed rows on mobile) */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3">
        {STEPS.map((step, idx) => (
          <div
            key={step.num}
            data-reveal
            data-row-reveal
            className={`relative pl-[52px] pr-5 sm:px-8 py-6 md:p-10 flex flex-col justify-between gap-4 md:gap-6 ${
              idx < 2 ? 'border-b md:border-b-0 md:border-r border-dashed border-taupe' : ''
            }`}
          >
            {idx < 2 && (
              <span
                aria-hidden="true"
                className="hidden md:block absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-ink z-10"
              />
            )}
            <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
              {step.num}
            </span>
            <div className="flex flex-col gap-1.5 md:gap-2">
              <h3 className="font-display font-medium text-[clamp(28px,2.8vw,40px)] leading-[1.1] tracking-[-0.015em] text-ink">
                {step.title}
              </h3>
              <p className="font-body font-normal text-[clamp(16px,1.35vw,18px)] leading-[1.55] text-ink max-w-[36ch]">
                {step.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
