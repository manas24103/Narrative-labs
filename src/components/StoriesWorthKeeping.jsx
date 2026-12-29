import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import readingRoom from '../../assets/reading-room.jpg';
import writingDesk from '../../assets/writing-desk.jpg';
import hardbackBook from '../../assets/hardback-book.jpg';

export default function StoriesWorthKeeping() {
  const sectionRef = useRef(null);
  const bookRef = useRef(null);
  const shadowRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const book = bookRef.current;
    const shadow = shadowRef.current;
    if (!section || !book) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: '(max-width: 767px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isMobile, reduceMotion } = context.conditions;
        if (reduceMotion) return;

        // Gentle staggered reveals for surrounding frames and captions
        const reveals = Array.from(section.querySelectorAll('[data-swk-reveal]'));
        if (reveals.length) {
          gsap.from(reveals, {
            y: 16,
            opacity: 0,
            duration: 0.68,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 82%',
              once: true,
            },
          });
        }

        // CSS 3D hardback breaks out of its pastel square and turns on scroll
        const bookTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'bottom 20%',
            scrub: 0.7,
          },
        });

        bookTl.fromTo(
          book,
          {
            rotateY: isMobile ? -36 : -42,
            rotateX: isMobile ? 9 : 11,
            rotateZ: -2,
            y: isMobile ? 22 : 30,
            scale: isMobile ? 0.96 : 0.94,
          },
          {
            rotateY: isMobile ? 26 : 28,
            rotateX: isMobile ? -5 : -6,
            rotateZ: 1.5,
            y: isMobile ? -22 : -34,
            scale: isMobile ? 1.05 : 1.08,
            ease: 'none',
          },
          0
        );

        if (shadow) {
          bookTl.fromTo(
            shadow,
            { x: -16, scaleX: 0.9, opacity: 0.24 },
            { x: 18, scaleX: 1.08, opacity: 0.14, ease: 'none' },
            0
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
      aria-labelledby="stories-heading"
      className="relative w-full bg-cream md:border-b md:border-dashed md:border-taupe pl-[40px] pr-2 md:px-0 py-10 md:py-16 overflow-clip"
    >
      {/* Desktop 3x3 Dashed Grid with Ink Dots at Intersections (unchanged) */}
      <div aria-hidden="true" className="hidden md:grid pointer-events-none absolute inset-0 grid-cols-12 z-20">
        <div className="col-span-3 border-r border-dashed border-taupe relative">
          <span className="absolute top-1/3 -right-[3.5px] w-[7px] h-[7px] bg-ink" />
          <span className="absolute top-2/3 -right-[3.5px] w-[7px] h-[7px] bg-ink" />
        </div>
        <div className="col-span-6 border-r border-dashed border-taupe relative">
          <span className="absolute top-1/3 -right-[3.5px] w-[7px] h-[7px] bg-ink" />
          <span className="absolute top-2/3 -right-[3.5px] w-[7px] h-[7px] bg-ink" />
        </div>
        <div className="col-span-3 relative" />
      </div>
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-x-0 top-1/3 border-t border-dashed border-taupe z-20"
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-x-0 top-2/3 border-t border-dashed border-taupe z-20"
      />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-y-0">
        {/* Row 1, Col 1: Bright Daylight Study Photo (breaks past mobile rails) */}
        <div data-swk-reveal className="md:col-span-3 px-2 sm:px-4 md:px-0">
          <img
            src={readingRoom}
            alt="Bright daylight library reading room"
            loading="lazy"
            className="w-full h-48 md:h-64 object-cover photo-daylight"
          />
        </div>

        {/* Row 1, Col 2: Headline */}
        <div data-swk-reveal className="md:col-span-6 flex flex-col items-center justify-center px-8 md:px-6 py-1 md:py-10">
          <h2
            id="stories-heading"
            className="font-display font-medium text-ink text-center leading-[1.08] tracking-[-0.015em] text-[clamp(32px,8vw,44px)]"
          >
            Stories worth{' '}
            <span className="font-note font-semibold text-[1.28em] leading-[0.88] inline-block">
              keeping.
            </span>
          </h2>
          <div className="md:hidden mt-3 flex items-center gap-3 text-center">
            <span className="font-label font-light text-[10px] tracking-editorial uppercase text-ink">
              BOUND TO LAST
            </span>
            <span aria-hidden="true" className="w-1 h-1 bg-ink" />
            <span className="font-label font-light text-[10px] tracking-editorial uppercase text-ink">
              FORM / VOICE
            </span>
          </div>
        </div>

        {/* Row 1, Col 3: Quiet Captions (Desktop) */}
        <div data-swk-reveal className="hidden md:flex md:col-span-3 p-6 flex-col justify-end gap-0.5">
          <span className="font-label font-light text-[11px] leading-[1.35] tracking-editorial uppercase text-ink">
            BOUND TO LAST
          </span>
          <span className="font-label font-light text-[11px] leading-[1.35] tracking-editorial uppercase text-ink">
            FORM / VOICE
          </span>
        </div>

        {/* Row 2, Col 1: Plain Cream Space */}
        <div className="hidden md:block md:col-span-3" />

        {/* Row 2, Col 2: Pastel Wash Square + CSS 3D Hardback Breaking Out */}
        <div className="md:col-span-6 pastel-wash relative flex flex-col items-center justify-center py-6 md:py-8 mx-4 sm:mx-8 md:mx-0 z-30 overflow-visible">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-10 -left-10 w-52 h-52 rounded-full bg-blush/45 blur-[2px]" />
            <div className="absolute -bottom-12 -right-8 w-56 h-56 rounded-full bg-pale-aqua/50 blur-[2px]" />
            <div className="absolute top-6 right-10 w-36 h-36 rounded-full bg-peach/50" />
          </div>

          <div className="book-stage relative z-20 flex items-center justify-center -my-6 md:-my-4">
            <div
              ref={bookRef}
              className="book-3d will-change-transform"
              role="img"
              aria-label="Cream linen-bound hardback book titled Stories worth keeping"
            >
              {/* Front Linen Cover */}
              <div className="book-face book-front bg-paper border border-taupe/70 overflow-hidden shadow-[0_14px_34px_rgba(30,27,26,0.12)]">
                <img
                  src={hardbackBook}
                  alt=""
                  className="w-full h-full object-cover photo-daylight"
                />
                {/* Subtle cloth hinge crease */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-3.5 w-[1px] bg-ink/12 shadow-[1px_0_3px_rgba(30,27,26,0.08)]"
                />
                {/* Fine debossed cover rule */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-5 left-7 border border-taupe/45"
                />
                {/* Cover Title in Playfair Display */}
                <div className="pointer-events-none absolute inset-5 left-7 flex flex-col items-center justify-center px-4 text-center">
                  <span className="font-display font-medium text-ink/85 text-[clamp(21px,2.2vw,28px)] leading-[1.15] tracking-[-0.01em]">
                    Stories
                    <br />
                    worth
                    <br />
                    keeping
                  </span>
                </div>
              </div>

              {/* Back Linen Cover */}
              <div className="book-face book-back bg-[#efe9dc] border border-taupe/70">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-3.5 w-[1px] bg-ink/10"
                />
              </div>

              {/* Spine */}
              <div className="book-face book-spine flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="font-label font-light text-[9px] tracking-[0.28em] uppercase text-ink/45 [writing-mode:vertical-rl] rotate-180 select-none"
                >
                  NARRATIVE LABS
                </span>
              </div>

              {/* Page Edges */}
              <div className="book-face book-pages-right" aria-hidden="true" />
              <div className="book-face book-pages-top" aria-hidden="true" />
              <div className="book-face book-pages-bottom" aria-hidden="true" />
            </div>
          </div>

          {/* Grounded Soft Shadow */}
          <div
            ref={shadowRef}
            aria-hidden="true"
            className="mt-8 md:mt-5 w-48 md:w-60 h-4 rounded-full bg-ink/20 blur-md will-change-transform"
          />
        </div>

        {/* Row 2, Col 3: Plain Cream Space */}
        <div className="hidden md:block md:col-span-3" />

        {/* Row 3, Col 1: Plain Cream Space */}
        <div data-swk-reveal className="hidden md:flex md:col-span-3 p-6 flex-col items-end justify-start gap-0.5">
          <span className="font-label font-light text-[11px] leading-[1.35] tracking-editorial uppercase text-ink">
            NARRATIVE LABS
          </span>
        </div>

        {/* Row 3, Col 2: Empty Cream Space */}
        <div className="hidden md:block md:col-span-6" />

        {/* Row 3, Col 3: Bright Daylight Desk Photo */}
        <div data-swk-reveal className="md:col-span-3 px-2 sm:px-4 md:px-0">
          <img
            src={writingDesk}
            alt="Sunlit wooden writing desk"
            loading="lazy"
            className="w-full h-48 md:h-64 object-cover photo-daylight"
          />
        </div>
      </div>
    </section>
  );
}
