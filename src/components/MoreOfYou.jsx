import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import fountainPenEditorial from '../../assets/fountain-pen-editorial.jpg';

export default function MoreOfYou() {
  const sectionRef = useRef(null);
  const washOverlayRef = useRef(null);
  const strikePathRef = useRef(null);
  const mStrikePathRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const wash = washOverlayRef.current;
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

        // Desktop 3x3 choreography (unchanged)
        if (isDesktop) {
          const strike = strikePathRef.current;
          const wordMore = section.querySelector('[data-moy-word="more"]');
          const wordOf = section.querySelector('[data-moy-word="of"]');
          const wordYou = section.querySelector('[data-moy-word="you"]');
          const penFrame = section.querySelector('[data-moy-pen]');
          if (!strike) return;

          const length = strike.getTotalLength();
          gsap.set(strike, { strokeDasharray: length, strokeDashoffset: length });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
              once: true,
            },
          });

          if (wash) {
            gsap.set(wash, { backgroundColor: 'rgba(221, 180, 206, 0.22)', opacity: 0 });
            tl.to(wash, { opacity: 1, duration: 0.45, ease: 'power1.out' }, 0);
          }

          tl.from(
            wordMore,
            { y: 26, opacity: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform,opacity' },
            0.08
          );

          if (wash) {
            tl.to(
              wash,
              { backgroundColor: 'rgba(203, 227, 226, 0.28)', duration: 0.55, ease: 'power1.inOut' },
              0.42
            );
          }

          tl.from(
            wordOf,
            { y: 26, opacity: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform,opacity' },
            0.45
          );

          if (penFrame) {
            tl.from(
              penFrame,
              { scale: 0.94, opacity: 0, duration: 0.65, ease: 'power2.out', clearProps: 'transform,opacity' },
              0.55
            );
          }

          if (wash) {
            tl.to(
              wash,
              { backgroundColor: 'rgba(237, 211, 184, 0.28)', duration: 0.6, ease: 'power1.inOut' },
              0.8
            );
          }

          tl.from(
            wordYou,
            { y: 28, rotate: -3, opacity: 0, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' },
            0.84
          );

          tl.to(strike, { strokeDashoffset: 0, duration: 0.72, ease: 'power2.inOut' }, 1.12);

          if (wash) {
            tl.to(wash, { opacity: 0, duration: 1.0, ease: 'power1.out' }, 1.75);
          }
        }

        // Mobile full-screen MORE / OF / pen / You. landing one at a time on scroll
        if (isMobile) {
          const mMore = section.querySelector('[data-mmoy="more"]');
          const mOf = section.querySelector('[data-mmoy="of"]');
          const mPen = section.querySelector('[data-mmoy="pen"]');
          const mYou = section.querySelector('[data-mmoy="you"]');
          const mStrike = mStrikePathRef.current;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
              once: true,
            },
          });

          if (mStrike) {
            const len = mStrike.getTotalLength();
            gsap.set(mStrike, { strokeDasharray: len, strokeDashoffset: len });
            tl.to(mStrike, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut' }, 0.92);
          }

          if (mMore) {
            tl.from(
              mMore,
              { y: 28, opacity: 0, duration: 0.5, ease: 'power3.out', clearProps: 'transform,opacity' },
              0.05
            );
          }
          if (mOf) {
            tl.from(
              mOf,
              { y: 28, opacity: 0, duration: 0.5, ease: 'power3.out', clearProps: 'transform,opacity' },
              0.28
            );
          }
          if (mPen) {
            tl.from(
              mPen,
              { scale: 0.92, opacity: 0, duration: 0.6, ease: 'power2.out', clearProps: 'transform,opacity' },
              0.42
            );
          }
          if (mYou) {
            tl.from(
              mYou,
              { y: 30, rotate: -3, opacity: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform,opacity' },
              0.62
            );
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
      aria-label="More of You"
      className="relative w-full bg-cream border-b border-dashed border-taupe overflow-clip"
    >
      {/* Dynamic Pastel Wash Shift Layer (Desktop) */}
      <div
        ref={washOverlayRef}
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-0 z-[1] opacity-0"
      />

      {/* Mobile-only Pastel Wash + Translucent Circles */}
      <div aria-hidden="true" className="md:hidden pointer-events-none absolute inset-0 z-0 pastel-wash overflow-hidden">
        <div className="absolute -top-14 -right-12 w-60 h-60 rounded-full bg-blush/45 blur-[2px]" />
        <div className="absolute top-[42%] -left-16 w-64 h-64 rounded-full bg-pale-aqua/50 blur-[2px]" />
        <div className="absolute -bottom-16 right-4 w-56 h-56 rounded-full bg-peach/45 blur-[2px]" />
      </div>

      {/* Desktop 3x3 Dashed Grid with Ink Dots at Intersections (unchanged) */}
      <div aria-hidden="true" className="hidden md:grid pointer-events-none absolute inset-0 grid-cols-3 z-20">
        <div className="border-r border-dashed border-taupe relative">
          <span className="absolute top-1/3 -right-[3.5px] w-[7px] h-[7px] bg-ink" />
          <span className="absolute top-2/3 -right-[3.5px] w-[7px] h-[7px] bg-ink" />
        </div>
        <div className="border-r border-dashed border-taupe relative">
          <span className="absolute top-1/3 -right-[3.5px] w-[7px] h-[7px] bg-ink" />
          <span className="absolute top-2/3 -right-[3.5px] w-[7px] h-[7px] bg-ink" />
        </div>
        <div />
      </div>
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-x-0 top-1/3 border-t border-dashed border-taupe z-20"
      />
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute inset-x-0 top-2/3 border-t border-dashed border-taupe z-20"
      />

      {/* =================== MOBILE MORE OF YOU (<768px): Full Screen =================== */}
      <div className="md:hidden relative z-10 min-h-[100svh] pl-[52px] pr-5 py-8 flex flex-col justify-between gap-4">
        {/* Top Line Edit Strip */}
        <div className="pb-4 border-b border-dashed border-taupe flex items-baseline justify-between gap-2">
          <span className="font-label font-light text-[10px] tracking-editorial uppercase text-ink">
            LINE EDIT
          </span>
          <div className="relative inline-flex items-center py-0.5">
            <span className="font-label font-light text-[10px] tracking-editorial uppercase text-ink">
              NOT MORE CONTENT.
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 210 16"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -left-1 -right-1 top-1/2 -translate-y-1/2 w-[calc(100%+8px)] h-4"
            >
              <path
                ref={mStrikePathRef}
                d="M 2 10 C 52 7, 118 11, 168 7 C 186 6, 198 7.5, 208 6.5"
                stroke="#1E1B1A"
                strokeOpacity="0.82"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Giant MORE / OF */}
        <div className="font-display font-medium text-ink uppercase leading-[0.86] tracking-[-0.025em] text-[clamp(68px,21vw,94px)]">
          <span data-mmoy="more" className="block will-change-transform">
            MORE
          </span>
          <span data-mmoy="of" className="block pl-2 will-change-transform">
            OF
          </span>
        </div>

        {/* Pen Photo breaking across the page width */}
        <div className="-ml-4 -mr-5 my-1 relative z-20">
          <img
            data-mmoy="pen"
            src={fountainPenEditorial}
            alt="Fountain pen resting on sunlit cream paper"
            loading="lazy"
            className="w-full h-[clamp(180px,48vw,230px)] object-cover photo-daylight shadow-[0_14px_34px_rgba(30,27,26,0.12)] will-change-transform"
          />
        </div>

        {/* Giant You. */}
        <div className="flex flex-col items-end">
          <span
            data-mmoy="you"
            className="font-note font-semibold text-ink leading-[0.82] text-[clamp(86px,26vw,122px)] inline-block will-change-transform"
          >
            You.
          </span>
        </div>

        {/* Quiet Bottom Notes */}
        <div className="pt-4 border-t border-dashed border-taupe flex items-baseline justify-between">
          <span className="font-note font-semibold text-[22px] leading-none text-ink">
            stet — rewrite
          </span>
          <span className="font-note font-semibold text-[20px] leading-none text-ink">
            ink &amp; paper
          </span>
        </div>
      </div>

      {/* =================== DESKTOP MORE OF YOU (>=768px): Unchanged =================== */}
      <div className="hidden md:grid relative z-10 grid-cols-3">
        {/* Cell 1,1: Pastel Wash Checker Cell + Pencil Strike-through */}
        <div className="p-10 flex flex-col justify-between gap-4 pastel-cell-a relative overflow-hidden min-h-[240px]">
          <div aria-hidden="true" className="absolute -bottom-8 -right-8 w-40 h-40 rounded-full bg-blush/35 pointer-events-none" />
          <span className="relative z-10 font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
            LINE EDIT
          </span>

          <div className="relative z-10 inline-flex items-center self-start py-1">
            <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
              NOT MORE CONTENT.
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 210 16"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -left-1 -right-1 top-1/2 -translate-y-1/2 w-[calc(100%+8px)] h-4"
            >
              <path
                ref={strikePathRef}
                d="M 2 10 C 52 7, 118 11, 168 7 C 186 6, 198 7.5, 208 6.5"
                stroke="#1E1B1A"
                strokeOpacity="0.82"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Cell 1,2: Cream Checker Cell */}
        <div className="flex p-10 items-end justify-center bg-cream/65 min-h-[240px]">
          <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
            PROOF 03 · LINE EDIT
          </span>
        </div>

        {/* Cell 1,3: Pastel Wash Checker Cell */}
        <div className="flex p-10 items-start justify-end pastel-cell-b relative overflow-hidden min-h-[240px]">
          <div aria-hidden="true" className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-pale-aqua/45 pointer-events-none" />
          <span className="relative z-10 font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
            NARRATIVE LABS
          </span>
        </div>

        {/* Cell 2,1: MORE OF in Playfair Display 500 */}
        <div className="p-10 flex items-center bg-cream/65 z-10">
          <div className="font-display font-medium text-ink uppercase leading-[0.92] tracking-[-0.02em] text-[clamp(52px,7.6vw,112px)] min-w-0">
            <span data-moy-word="more" className="block will-change-transform">
              MORE
            </span>
            <span data-moy-word="of" className="block will-change-transform">
              OF
            </span>
          </div>
        </div>

        {/* Cell 2,2: Paper Centre Cell with Fountain Pen Breaking Out */}
        <div className="bg-paper relative flex items-center justify-center py-0 z-30">
          <img
            data-moy-pen
            src={fountainPenEditorial}
            alt="Fountain pen breaking out of cream-white centre cell"
            loading="lazy"
            className="w-96 h-72 object-cover -mx-8 -my-6 border border-paper photo-daylight will-change-transform"
          />
        </div>

        {/* Cell 2,3: You. in Caveat 600 */}
        <div className="p-10 flex items-center justify-end bg-cream/65 z-10">
          <span
            data-moy-word="you"
            className="font-note font-semibold text-ink leading-[0.9] text-[clamp(64px,8.5vw,122px)] inline-block will-change-transform"
          >
            You.
          </span>
        </div>

        {/* Cell 3,1: Pastel Wash Checker Cell */}
        <div className="flex p-10 items-end pastel-cell-b relative overflow-hidden min-h-[240px]">
          <div aria-hidden="true" className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-peach/45 pointer-events-none" />
          <span className="relative z-10 font-note font-semibold text-[26px] leading-[1.05] text-ink">
            stet — rewrite
          </span>
        </div>

        {/* Cell 3,2: Cream Checker Cell */}
        <div className="flex p-10 items-start justify-center bg-cream/65 min-h-[240px]" />

        {/* Cell 3,3: Pastel Wash Checker Cell */}
        <div className="p-10 flex items-end justify-end pastel-cell-a relative overflow-hidden min-h-[240px]">
          <div aria-hidden="true" className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-blush/30 pointer-events-none" />
          <span className="relative z-10 font-note font-semibold text-[22px] leading-[1.05] text-ink">
            ink &amp; paper
          </span>
        </div>
      </div>
    </section>
  );
}
