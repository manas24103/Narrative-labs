import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import typewriterPage from '../../assets/typewriter-page.jpg';
import manuscriptDetail from '../../assets/manuscript-detail.jpg';

const DESKTOP_PAGES = [
  { type: 'image', src: typewriterPage, alt: 'Typewriter page with typed literary lines in soft daylight', label: 'FIG. 07 · MANUSCRIPT', note: 'stet · draft one' },
  { type: 'sheet', wash: 'bg-paper', label: 'SHEET 02 · MARGIN', note: 'first draft' },
  { type: 'image', src: manuscriptDetail, alt: 'Blank textured cream cotton paper sheet', label: 'FIG. 08 · PAPER STUDY', note: 'voice notes' },
  { type: 'sheet', wash: 'bg-[#f9f6ef]', label: 'SHEET 04 · PROOF', note: 'line edit' },
  { type: 'image', src: typewriterPage, alt: 'Typewriter manuscript sheet in daylight', label: 'FIG. 09 · FOLIO', note: 'final draft' },
];

const MOBILE_PAGES = DESKTOP_PAGES;

function DrumPage({ page }) {
  if (page.type === 'image') {
    return (
      <figure className="w-full h-full m-0 bg-paper border border-taupe p-3.5 flex flex-col justify-between shadow-[0_10px_28px_rgba(30,27,26,0.06)]">
        <div className="w-full flex-1 overflow-hidden min-h-0">
          <img
            src={page.src}
            alt={page.alt}
            className="w-full h-full object-cover photo-daylight"
          />
        </div>
        <figcaption className="mt-2.5 flex justify-between items-baseline gap-2">
          <span className="font-label font-light text-[10px] leading-[1.3] tracking-editorial uppercase text-ink">
            {page.label}
          </span>
          <span className="font-note font-semibold text-[19px] leading-[1.05] text-ink shrink-0">
            {page.note}
          </span>
        </figcaption>
      </figure>
    );
  }

  return (
    <div
      className={`w-full h-full ${page.wash} border border-taupe p-4 flex flex-col justify-between shadow-[0_10px_28px_rgba(30,27,26,0.05)]`}
    >
      <div className="flex-1 w-full drum-sheet-lines border-l border-dashed border-blush/70 pl-3 flex flex-col justify-center">
        <span className="font-note font-semibold text-[28px] text-ink/70 leading-tight">
          {page.note}
        </span>
      </div>
      <div className="mt-2.5 flex justify-between items-baseline gap-2">
        <span className="font-label font-light text-[10px] leading-[1.3] tracking-editorial uppercase text-ink">
          {page.label}
        </span>
        <span className="font-note font-semibold text-[18px] leading-[1.05] text-ink/75">
          draft
        </span>
      </div>
    </div>
  );
}

export default function FindYourVoice() {
  const sectionRef = useRef(null);
  const drumRef = useRef(null);
  const mobileDrumRef = useRef(null);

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

        const reveals = Array.from(section.querySelectorAll('[data-fyv-reveal]'));
        if (reveals.length) {
          gsap.from(reveals, {
            y: 18,
            opacity: 0,
            duration: 0.72,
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

        // Scroll-driven rotating manuscript drum (desktop: 5-face cylinder, mobile: simpler 3-face roll)
        if (isDesktop && drumRef.current) {
          gsap.fromTo(
            drumRef.current,
            { rotateX: 0 },
            {
              rotateX: 165,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
                end: 'bottom 15%',
                scrub: 0.85,
              },
            }
          );
        }

        if (isMobile && mobileDrumRef.current) {
          gsap.fromTo(
            mobileDrumRef.current,
            { rotateX: 0 },
            {
              rotateX: 144,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 72%',
                end: 'bottom 20%',
                scrub: 0.75,
              },
            }
          );
        }
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Find Your Voice"
      className="relative w-full bg-cream md:border-b md:border-solid md:border-taupe/45 pl-[52px] pr-5 sm:px-8 md:px-12 py-12 md:py-24 overflow-clip"
    >
      <div className="relative z-10 max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-y-12 items-center">
        {/* Top Captions */}
        <div data-fyv-reveal className="md:col-span-6 flex items-baseline justify-between md:block pb-3 md:pb-0 border-b border-dashed border-taupe md:border-0">
          <span className="font-label font-light text-[10.5px] md:text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
            CRAFT · 03
          </span>
          <span className="md:hidden font-label font-light text-[10px] leading-[1.3] tracking-editorial uppercase text-ink/75">
            TYPEWRITER STUDY
          </span>
        </div>
        <div data-fyv-reveal className="hidden md:block md:col-span-6 md:text-right">
          <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
            NARRATIVE LABS · TYPEWRITER STUDY
          </span>
        </div>

        {/* Left: Giant Stacked FIND YOUR + Voice */}
        <div data-fyv-reveal className="md:col-span-7 flex flex-col justify-center">
          <div className="font-display font-medium text-ink uppercase leading-[0.9] md:leading-[0.92] tracking-[-0.02em] text-[clamp(56px,17vw,118px)]">
            <span className="block">FIND</span>
            <span className="block">YOUR</span>
            <span className="block font-note font-semibold normal-case tracking-normal leading-[0.84] text-[clamp(72px,21vw,132px)]">
              Voice
            </span>
          </div>
          <p className="font-note font-semibold text-[clamp(26px,2.4vw,32px)] leading-[1.1] text-ink mt-3 md:mt-4">
            write what only you can
          </p>
        </div>

        {/* Right: Scroll-Driven Rotating Drum of Manuscript Pages */}
        <div className="md:col-span-5 flex items-center justify-center md:justify-end py-5 md:py-10 -mx-2 sm:mx-0">
          {/* Desktop 5-face cylindrical drum (unchanged) */}
          <div className="hidden md:block w-full max-w-[340px] drum-stage">
            <div ref={drumRef} className="drum-cylinder will-change-transform">
              {DESKTOP_PAGES.map((page, idx) => (
                <div
                  key={idx}
                  className="drum-face"
                  style={{
                    transform: `rotateX(${-idx * 72}deg) translateZ(215px)`,
                  }}
                >
                  <DrumPage page={page} />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile closed 5-face drum sized cleanly to the screen width */}
          <div className="md:hidden w-[calc(100vw-56px)] max-w-[340px] drum-stage py-4">
            <div ref={mobileDrumRef} className="drum-cylinder will-change-transform">
              {MOBILE_PAGES.map((page, idx) => (
                <div
                  key={idx}
                  className="drum-face"
                  style={{
                    transform: `rotateX(${-idx * 72}deg) translateZ(135px)`,
                  }}
                >
                  <DrumPage page={page} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
