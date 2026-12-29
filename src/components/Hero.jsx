import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import libraryArches from '../../assets/library-arches.jpg';
import writingDesk from '../../assets/writing-desk.jpg';
import writerWindow from '../../assets/writer-window.jpg';
import manuscriptDetail from '../../assets/manuscript-detail.jpg';

const CARD_CONFIG = {
  main: { rot: -2.2, desktopScale: 0.82, mobileScale: 0.88, jx: 0, jy: 0, delay: 0 },
  'small-top': { rot: -7.5, desktopScale: 0.72, mobileScale: 0.82, jx: -14, jy: -10, delay: 0.08 },
  'small-bottom': { rot: 6.2, desktopScale: 0.72, mobileScale: 0.82, jx: -8, jy: 12, delay: 0.13 },
  detail: { rot: 8.4, desktopScale: 0.74, mobileScale: 0.84, jx: 16, jy: 4, delay: 0.11 },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: '(max-width: 767px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isMobile, reduceMotion } = context.conditions;
        if (reduceMotion) return;

        const cards = Array.from(stage.querySelectorAll('[data-burst-card]'));
        const textEls = Array.from(section.querySelectorAll('[data-hero-reveal]'));

        const stageRect = stage.getBoundingClientRect();
        const stageCenterX = stageRect.left + stageRect.width / 2;
        const stageCenterY = stageRect.top + stageRect.height / 2;

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          delay: 0.1,
        });

        if (textEls.length) {
          tl.from(
            textEls,
            {
              y: isMobile ? 10 : 14,
              opacity: 0,
              duration: 0.7,
              stagger: 0.07,
              clearProps: 'transform,opacity',
            },
            0
          );
        }

        cards.forEach((card) => {
          const key = card.getAttribute('data-burst-card');
          const cfg = CARD_CONFIG[key] || {
            rot: 0,
            desktopScale: 0.85,
            mobileScale: 0.85,
            jx: 0,
            jy: 0,
            delay: 0.06,
          };

          const rect = card.getBoundingClientRect();
          const cardCenterX = rect.left + rect.width / 2;
          const cardCenterY = rect.top + rect.height / 2;

          let dx = stageCenterX - cardCenterX + cfg.jx;
          let dy = stageCenterY - cardCenterY + cfg.jy;

          // Simpler, calmer burst on mobile with no sideways overflow
          if (isMobile) {
            dx = gsap.utils.clamp(-36, 36, dx * 0.42);
            dy = gsap.utils.clamp(-70, 70, dy * 0.42);
          }

          gsap.set(card, {
            x: dx,
            y: dy,
            rotation: isMobile ? cfg.rot * 0.55 : cfg.rot,
            scale: isMobile ? cfg.mobileScale : cfg.desktopScale,
            opacity: 0.01,
          });

          tl.to(
            card,
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: isMobile ? 0.78 : 1.12,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
            },
            (isMobile ? 0.12 : 0.18) + cfg.delay
          );
        });
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Narrative Labs"
      className="relative w-full bg-cream border-b border-dashed border-taupe py-8 md:py-12 overflow-clip"
    >
      {/* Selective 3-Track Dashed Grid Overlay with Ink Dots at Intersections (Desktop) */}
      <div aria-hidden="true" className="hidden md:block pointer-events-none absolute inset-0 z-[2]">
        <span className="absolute inset-y-0 left-[16.6667%] border-r border-dashed border-taupe" />
        <span className="absolute inset-y-0 left-3/4 border-r border-dashed border-taupe" />
        <span className="absolute inset-x-0 top-20 lg:top-24 border-t border-dashed border-taupe" />
        <span className="absolute inset-x-0 bottom-16 lg:bottom-20 border-t border-dashed border-taupe" />
        <span className="absolute left-[16.6667%] top-20 lg:top-24 w-[7px] h-[7px] bg-ink -translate-x-1/2 -translate-y-1/2" />
        <span className="absolute left-3/4 top-20 lg:top-24 w-[7px] h-[7px] bg-ink -translate-x-1/2 -translate-y-1/2" />
        <span className="absolute left-[16.6667%] bottom-16 lg:bottom-20 w-[7px] h-[7px] bg-ink -translate-x-1/2 translate-y-1/2" />
        <span className="absolute left-3/4 bottom-16 lg:bottom-20 w-[7px] h-[7px] bg-ink -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-8 md:px-12 flex flex-col gap-6 md:gap-9">
        {/* Top Row: Quiet Editorial Caption + Stacked Title & Headline */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-start">
          <div
            data-hero-reveal
            className="md:col-span-3 md:pr-3 flex flex-col items-start md:items-end md:text-right gap-1"
          >
            <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
              LITERARY / STUDIO
            </span>
            <span className="font-note font-semibold text-[21px] leading-[1.05] text-ink">
              fig. 01 — burst
            </span>
          </div>

          <div
            data-hero-reveal
            className="md:col-span-9 flex flex-col items-start md:items-end md:text-right gap-2"
          >
            <div
              aria-hidden="true"
              className="font-label font-light tracking-editorial uppercase text-ink leading-[1.03] text-[clamp(30px,5vw,60px)]"
            >
              <span className="block">NARRATIVE</span>
              <span className="block">LABS</span>
            </div>
            <h1 className="font-display font-medium text-ink tracking-[-0.01em] leading-[1.2] text-[clamp(22px,2.3vw,30px)]">
              Some voices are{' '}
              <span className="font-note font-semibold text-[1.28em] leading-[0.9] inline-block px-[0.04em]">
                impossible
              </span>{' '}
              to forget.
            </h1>
          </div>
        </div>

        {/* Burst Composition: 2 smaller photos, 1 large main photo, 1 manuscript detail */}
        <div
          ref={stageRef}
          className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 lg:gap-7 items-center py-1"
        >
          {/* Two smaller photos */}
          <div className="order-2 md:order-1 md:col-span-3 grid grid-cols-2 md:grid-cols-1 gap-3 md:gap-4">
            <figure
              data-burst-card="small-top"
              className="relative z-[3] m-0 bg-paper border border-taupe p-1.5 will-change-transform"
            >
              <img
                src={libraryArches}
                alt="Sunlit library arches"
                className="w-full h-[132px] md:h-[clamp(132px,12.2vw,172px)] object-cover photo-daylight"
              />
            </figure>
            <figure
              data-burst-card="small-bottom"
              className="relative z-[2] m-0 bg-paper border border-taupe p-1.5 will-change-transform"
            >
              <img
                src={writingDesk}
                alt="Sunlit writing desk"
                className="w-full h-[132px] md:h-[clamp(132px,12.2vw,172px)] object-cover photo-daylight"
              />
            </figure>
          </div>

          {/* One large main photo */}
          <div className="order-1 md:order-2 md:col-span-6">
            <figure
              data-burst-card="main"
              className="relative z-[4] m-0 bg-paper border border-taupe p-2 will-change-transform"
            >
              <img
                src={writerWindow}
                alt="Writer by bright window"
                className="w-full h-[clamp(230px,60vw,310px)] md:h-[clamp(300px,28.5vw,410px)] object-cover photo-daylight"
              />
            </figure>
          </div>

          {/* One manuscript detail */}
          <div className="order-3 md:col-span-3">
            <div data-burst-card="detail" className="relative z-[3] flex flex-col gap-2 will-change-transform">
              <figure className="m-0 bg-paper border border-taupe p-2">
                <img
                  src={manuscriptDetail}
                  alt="Torn manuscript sheet detail"
                  className="w-full h-[200px] md:h-[clamp(184px,17vw,240px)] object-cover photo-daylight"
                />
              </figure>
              <span className="font-note font-semibold text-[20px] leading-[1.05] text-ink text-right">
                manuscript detail · draft
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Row: Single-use Tagline + Craft Labels */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-end">
          <div
            data-hero-reveal
            className="md:col-span-5 flex flex-col items-start md:items-end md:text-right gap-1"
          >
            <span className="font-note font-semibold text-[clamp(23px,2vw,28px)] leading-[1.05] text-ink">
              Trained in fiction, built for LinkedIn
            </span>
            <span className="font-label font-light text-[12px] leading-[1.35] tracking-editorial uppercase text-ink">
              VOICE · CRAFT · INK
            </span>
          </div>

          <div data-hero-reveal className="md:col-span-7 flex justify-start md:justify-end">
            <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
              LITERARY CRAFT
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
