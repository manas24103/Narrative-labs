import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import fountainPen from '../../assets/fountain-pen.png';

const DRAW_ROTATION = 190;
const REST_ROTATION = 206;

export default function Studio() {
  const sectionRef = useRef(null);
  const timelineWrapRef = useRef(null);
  const inkSvgRef = useRef(null);
  const inkPathRef = useRef(null);
  const penRef = useRef(null);

  useLayoutEffect(() => {
    const studio = sectionRef.current;
    const timelineWrap = timelineWrapRef.current;
    const inkSvg = inkSvgRef.current;
    const inkPath = inkPathRef.current;
    const pen = penRef.current;
    if (!studio || !timelineWrap || !inkSvg || !inkPath || !pen) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        if (context.conditions.reduceMotion) return;

        const pathLength = inkPath.getTotalLength();
        const reveals = Array.from(studio.querySelectorAll('[data-studio-reveal]'));

        // Measure the pen's nib offset from its CSS resting nib spot to any SVG path point
        const getPenNibDeltaToPathPoint = (pt) => {
          const svgRect = inkSvg.getBoundingClientRect();
          const viewBox = inkSvg.viewBox.baseVal;
          const scaleX = svgRect.width / viewBox.width;
          const scaleY = svgRect.height / viewBox.height;

          const targetX = svgRect.left + pt.x * scaleX;
          const targetY = svgRect.top + pt.y * scaleY;

          // Measured nib tip in transparent 1024x1024 PNG: 91.7% x, 7.32% y
          const parentRect = pen.offsetParent.getBoundingClientRect();
          const penSize = pen.offsetWidth;
          const restNibX = parentRect.left + pen.offsetLeft + penSize * 0.917;
          const restNibY = parentRect.top + pen.offsetTop + penSize * 0.0732;

          return {
            dx: targetX - restNibX,
            dy: targetY - restNibY,
          };
        };

        gsap.set(inkPath, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });

        // Gentle staggered reveals for portrait and text
        if (reveals.length) {
          gsap.from(reveals, {
            y: 18,
            opacity: 0,
            duration: 0.72,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: studio,
              start: 'top 82%',
              once: true,
            },
          });
        }

        // Fade in timeline without vertical shift so nib tracking stays exact
        gsap.from(timelineWrap, {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: timelineWrap,
            start: 'top 88%',
            once: true,
          },
        });

        const startPt = inkPath.getPointAtLength(0);
        const startDelta = getPenNibDeltaToPathPoint(startPt);

        gsap.set(pen, {
          x: startDelta.dx,
          y: startDelta.dy - 8,
          rotation: DRAW_ROTATION,
          opacity: 0,
        });

        const drawState = { progress: 0 };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: timelineWrap,
            start: 'top 84%',
            once: true,
          },
        });

        // Set nib lightly onto the start of the stroke
        tl.to(pen, {
          x: () => getPenNibDeltaToPathPoint(inkPath.getPointAtLength(0)).dx,
          y: () => getPenNibDeltaToPathPoint(inkPath.getPointAtLength(0)).dy,
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out',
        })
          // Draw the ink line once across Albatross -> Hymn of Heart -> Narrative Labs
          .to(drawState, {
            progress: 1,
            duration: 1.55,
            ease: 'power2.inOut',
            onUpdate() {
              const currentLen = pathLength * drawState.progress;
              inkPath.style.strokeDashoffset = String(pathLength - currentLen);
              const pt = inkPath.getPointAtLength(currentLen);
              const delta = getPenNibDeltaToPathPoint(pt);
              const microTilt = Math.sin(drawState.progress * Math.PI * 5) * 1.8;
              gsap.set(pen, {
                x: delta.dx,
                y: delta.dy,
                rotation: DRAW_ROTATION + microTilt,
              });
            },
          })
          // Lift slightly and glide to calm resting spot beside the row
          .to(pen, {
            x: 0,
            y: 0,
            rotation: REST_ROTATION,
            duration: 0.55,
            ease: 'power2.out',
          });
      },
      studio
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="studio"
      aria-labelledby="studio-heading"
      className="relative w-full scroll-mt-14 bg-cream md:border-b md:border-solid md:border-taupe/45 pl-[52px] pr-5 sm:px-8 md:px-12 py-12 md:py-24 overflow-clip"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-9 md:gap-12 lg:gap-14 items-center">
        {/* Left: Small Portrait Placeholder */}
        <div data-studio-reveal className="md:col-span-4 flex justify-center md:justify-start">
          <div
            role="img"
            aria-label="Portrait placeholder for Ritwika"
            className="w-56 h-72 bg-paper border border-dashed border-taupe p-5 flex flex-col items-center justify-center gap-1.5"
          >
            <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink text-center">
              PORTRAIT
            </span>
            <span className="font-note font-semibold text-[28px] leading-[1.05] text-ink">
              Ritwika
            </span>
          </div>
        </div>

        {/* Right: Studio Story + Single-Row Timeline with Fountain Pen */}
        <div className="md:col-span-8 flex flex-col items-start gap-4 md:gap-5">
          <span
            data-studio-reveal
            className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink"
          >
            10 · THE STUDIO
          </span>

          <h2
            id="studio-heading"
            data-studio-reveal
            className="font-display font-medium text-ink tracking-[-0.02em] leading-[1.06] text-[clamp(32px,4.4vw,58px)]"
          >
            A writing studio led by an{' '}
            <span className="font-note font-semibold text-[1.22em] leading-[0.9] inline-block px-[0.04em]">
              author.
            </span>
          </h2>

          <p
            data-studio-reveal
            className="font-body font-normal text-ink leading-[1.6] text-[clamp(16px,1.35vw,18px)] max-w-[58ch]"
          >
            Narrative Labs is a literary storytelling and personal branding studio founded by
            Ritwika, author of <em className="italic">Hymn of Heart</em> and{' '}
            <em className="italic">Albatross</em>.
          </p>

          {/* Single-Row Timeline: Albatross -> Hymn of Heart -> Narrative Labs */}
          <div ref={timelineWrapRef} className="w-full pt-[22px]">
            <div className="studio-timeline relative inline-flex items-end max-w-full">
              <div className="relative inline-flex flex-col items-stretch">
                <div className="relative inline-flex items-center flex-nowrap gap-1.5 sm:gap-3 md:gap-4 pt-2 pb-2 whitespace-nowrap">
                  <span className="relative z-[2] font-display font-medium italic text-[clamp(12.5px,1.85vw,22px)] leading-[1.2] text-ink">
                    Albatross
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative z-[2] font-label font-light text-[clamp(9.5px,1.1vw,12px)] text-ink/65"
                  >
                    →
                  </span>
                  <span className="relative z-[2] font-display font-medium italic text-[clamp(12.5px,1.85vw,22px)] leading-[1.2] text-ink">
                    Hymn of Heart
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative z-[2] font-label font-light text-[clamp(9.5px,1.1vw,12px)] text-ink/65"
                  >
                    →
                  </span>
                  <span className="relative z-[2] font-display font-medium text-[clamp(12.5px,1.85vw,22px)] leading-[1.2] text-ink">
                    Narrative Labs
                  </span>
                </div>

                {/* Hand-drawn ink line positioned clearly BELOW the three names */}
                <svg
                  ref={inkSvgRef}
                  aria-hidden="true"
                  viewBox="0 0 420 20"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none block w-full h-5 overflow-visible"
                >
                  <path
                    ref={inkPathRef}
                    d="M 2 11 C 88 7, 152 15, 224 10 C 296 6, 354 13, 418 9"
                    stroke="#1E1B1A"
                    strokeOpacity="0.65"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Truly transparent fountain pen that draws the ink line once, then rests beside it */}
              <img
                ref={penRef}
                src={fountainPen}
                alt="Fountain pen resting beside the Narrative Labs timeline"
                width="94"
                height="94"
                className="studio-pen absolute object-contain pointer-events-none z-[4] will-change-[transform,opacity]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
