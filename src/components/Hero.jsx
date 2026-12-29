import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import libraryArches from '../../assets/library-arches.jpg';
import writingDesk from '../../assets/writing-desk.jpg';
import writerWindow from '../../assets/writer-window.jpg';
import manuscriptDetail from '../../assets/manuscript-detail.jpg';

const CARD_CONFIG = {
  main: { rot: -2.2, desktopScale: 0.82, jx: 0, jy: 0, delay: 0 },
  'small-top': { rot: -7.5, desktopScale: 0.72, jx: -14, jy: -10, delay: 0.08 },
  'small-bottom': { rot: 6.2, desktopScale: 0.72, jx: -8, jy: 12, delay: 0.13 },
  detail: { rot: 8.4, desktopScale: 0.74, jx: 16, jy: 4, delay: 0.11 },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const notebookPrintsRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const printsWrap = notebookPrintsRef.current;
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

        // Desktop burst animation (unchanged)
        if (isDesktop && stage) {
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
                y: 14,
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
              jx: 0,
              jy: 0,
              delay: 0.06,
            };

            const rect = card.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const cardCenterY = rect.top + rect.height / 2;

            const dx = stageCenterX - cardCenterX + cfg.jx;
            const dy = stageCenterY - cardCenterY + cfg.jy;

            gsap.set(card, {
              x: dx,
              y: dy,
              rotation: cfg.rot,
              scale: cfg.desktopScale,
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
                duration: 1.12,
                ease: 'expo.out',
                clearProps: 'transform,opacity',
              },
              0.18 + cfg.delay
            );
          });
        }

        // Mobile pocket-notebook taped prints settle gently onto the page on load
        if (isMobile && printsWrap) {
          const textEls = Array.from(section.querySelectorAll('[data-mhero-reveal]'));
          const prints = Array.from(printsWrap.querySelectorAll('[data-taped-print]'));

          const tl = gsap.timeline({ delay: 0.06 });

          if (textEls.length) {
            tl.from(
              textEls,
              {
                y: 10,
                opacity: 0,
                duration: 0.55,
                stagger: 0.06,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              },
              0
            );
          }

          prints.forEach((print, idx) => {
            const targetRot = Number(print.getAttribute('data-rot') || 0);
            tl.fromTo(
              print,
              {
                y: 22 + idx * 6,
                scale: 0.88,
                rotation: targetRot * 0.35,
                opacity: 0,
              },
              {
                y: 0,
                scale: 1,
                rotation: targetRot,
                opacity: 1,
                duration: 0.68,
                ease: 'expo.out',
              },
              0.14 + idx * 0.08
            );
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
      id="hero"
      aria-label="Narrative Labs"
      className="relative w-full bg-cream md:border-b md:border-dashed md:border-taupe overflow-clip md:py-12"
    >
      {/* Desktop 3-Track Dashed Grid Overlay (unchanged) */}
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

      {/* =================== MOBILE HERO (<768px): Writer's Pocket Notebook =================== */}
      <div className="md:hidden relative z-10 w-full min-h-[calc(100svh-53px)] pl-[52px] pr-5 pt-4 pb-7 flex flex-col justify-between gap-4">
        {/* Top Wordmark + Headline */}
        <div className="flex flex-col gap-3">
          <div
            data-mhero-reveal
            className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-taupe/45"
          >
            <span className="font-label font-light text-[10px] tracking-editorial uppercase text-ink/85">
              LITERARY / STUDIO
            </span>
            <span className="font-note font-semibold text-[18px] leading-none text-ink">
              fig. 01 — burst
            </span>
          </div>

          <div data-mhero-reveal>
            <div
              aria-hidden="true"
              className="font-label font-light uppercase text-ink tracking-[0.15em] leading-[1.03] text-[clamp(27px,8.6vw,40px)]"
            >
              <span className="block">NARRATIVE</span>
              <span className="block">LABS</span>
            </div>
            <h1 className="mt-2 font-display font-medium text-ink tracking-[-0.015em] leading-[1.16] text-[clamp(21px,5.6vw,26px)]">
              Some voices are{' '}
              <span className="font-note font-semibold text-[1.28em] leading-[0.86] inline-block px-[0.04em]">
                impossible
              </span>{' '}
              to forget.
            </h1>
          </div>
        </div>

        {/* Taped Prints of Varied Sizes & Organic Tilts */}
        <div
          ref={notebookPrintsRef}
          className="relative my-2 h-[clamp(300px,84vw,356px)]"
        >
          {/* Small print 1: top-left, peach washi tape */}
          <figure
            data-taped-print
            data-rot="-6.5"
            style={{ transform: 'rotate(-6.5deg)' }}
            className="absolute -left-2 top-3 w-[38%] m-0 bg-paper p-[4px] pb-[9px] shadow-[0_6px_16px_rgba(30,27,26,0.12)] z-10 will-change-transform"
          >
            <span
              aria-hidden="true"
              className="washi-tape bg-peach/75 -translate-x-1/2 rotate-[4deg]"
            />
            <img
              src={libraryArches}
              alt="Sunlit library arches"
              className="w-full h-[96px] object-cover photo-daylight"
            />
          </figure>

          {/* Main large print: centre-right, aqua washi tape */}
          <figure
            data-taped-print
            data-rot="1.8"
            style={{ transform: 'rotate(1.8deg)' }}
            className="absolute right-0 top-[46px] w-[66%] m-0 bg-paper p-[5px] pb-[11px] shadow-[0_10px_24px_rgba(30,27,26,0.14)] z-20 will-change-transform"
          >
            <span
              aria-hidden="true"
              className="washi-tape bg-pale-aqua/80 -translate-x-1/2 -rotate-[3deg]"
            />
            <img
              src={writerWindow}
              alt="Writer by bright window"
              className="w-full h-[176px] object-cover photo-daylight"
            />
          </figure>

          {/* Small blank textured paper slip: bottom-left, blush washi tape */}
          <figure
            data-taped-print
            data-rot="-4"
            style={{ transform: 'rotate(-4deg)' }}
            className="absolute left-1 bottom-4 w-[31%] m-0 bg-paper p-[4px] pb-[8px] shadow-[0_6px_14px_rgba(30,27,26,0.11)] z-30 will-change-transform"
          >
            <span
              aria-hidden="true"
              className="washi-tape bg-blush/65 -translate-x-1/2 rotate-[6deg]"
            />
            <img
              src={manuscriptDetail}
              alt="Blank textured cream cotton paper detail"
              className="w-full h-[112px] object-cover photo-daylight"
            />
          </figure>

          {/* Small print 2: bottom-right, peach washi tape */}
          <figure
            data-taped-print
            data-rot="5.5"
            style={{ transform: 'rotate(5.5deg)' }}
            className="absolute right-2 bottom-1 w-[46%] m-0 bg-paper p-[4px] pb-[9px] shadow-[0_7px_18px_rgba(30,27,26,0.12)] z-30 will-change-transform"
          >
            <span
              aria-hidden="true"
              className="washi-tape bg-peach/70 -translate-x-1/2 -rotate-[5deg]"
            />
            <img
              src={writingDesk}
              alt="Sunlit writing desk"
              className="w-full h-[88px] object-cover photo-daylight"
            />
          </figure>
        </div>

        {/* Bottom Handwritten Tagline + Craft Labels */}
        <div data-mhero-reveal className="pt-3 border-t border-taupe/45 flex flex-col gap-1.5">
          <span className="font-note font-semibold text-[clamp(24px,6.4vw,29px)] leading-[1.03] text-ink">
            Trained in fiction, built for LinkedIn
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="font-label font-light text-[10px] tracking-editorial uppercase text-ink/85">
              VOICE · CRAFT · INK
            </span>
            <span className="font-label font-light text-[10px] tracking-editorial uppercase text-ink/70">
              LITERARY CRAFT
            </span>
          </div>
        </div>
      </div>

      {/* =================== DESKTOP HERO (>=768px): Unchanged =================== */}
      <div className="hidden md:flex relative z-10 w-full px-8 md:px-12 flex-col gap-9">
        {/* Top Row: Quiet Editorial Caption + Stacked Title & Headline */}
        <div className="grid grid-cols-12 gap-6 items-start">
          <div
            data-hero-reveal
            className="col-span-3 pr-3 flex flex-col items-end text-right gap-1"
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
            className="col-span-9 flex flex-col items-end text-right gap-2"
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

        {/* Burst Composition: 2 smaller photos, 1 large main photo, 1 blank textured paper */}
        <div
          ref={stageRef}
          className="relative grid grid-cols-12 gap-5 lg:gap-7 items-center py-1"
        >
          <div className="col-span-3 grid grid-cols-1 gap-4">
            <figure
              data-burst-card="small-top"
              className="relative z-[3] m-0 bg-paper border border-taupe p-1.5 will-change-transform"
            >
              <img
                src={libraryArches}
                alt="Sunlit library arches"
                className="w-full h-[clamp(132px,12.2vw,172px)] object-cover photo-daylight"
              />
            </figure>
            <figure
              data-burst-card="small-bottom"
              className="relative z-[2] m-0 bg-paper border border-taupe p-1.5 will-change-transform"
            >
              <img
                src={writingDesk}
                alt="Sunlit writing desk"
                className="w-full h-[clamp(132px,12.2vw,172px)] object-cover photo-daylight"
              />
            </figure>
          </div>

          <div className="col-span-6">
            <figure
              data-burst-card="main"
              className="relative z-[4] m-0 bg-paper border border-taupe p-2 will-change-transform"
            >
              <img
                src={writerWindow}
                alt="Writer by bright window"
                className="w-full h-[clamp(300px,28.5vw,410px)] object-cover photo-daylight"
              />
            </figure>
          </div>

          <div className="col-span-3">
            <div data-burst-card="detail" className="relative z-[3] flex flex-col gap-2 will-change-transform">
              <figure className="m-0 bg-paper border border-taupe p-2">
                <img
                  src={manuscriptDetail}
                  alt="Blank textured cream cotton paper detail"
                  className="w-full h-[clamp(184px,17vw,240px)] object-cover photo-daylight"
                />
              </figure>
              <span className="font-note font-semibold text-[20px] leading-[1.05] text-ink text-right">
                manuscript detail · draft
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Row: Single-use Tagline + Craft Labels */}
        <div className="grid grid-cols-12 gap-6 items-end">
          <div
            data-hero-reveal
            className="col-span-5 flex flex-col items-end text-right gap-1"
          >
            <span className="font-note font-semibold text-[clamp(23px,2vw,28px)] leading-[1.05] text-ink">
              Trained in fiction, built for LinkedIn
            </span>
            <span className="font-label font-light text-[12px] leading-[1.35] tracking-editorial uppercase text-ink">
              VOICE · CRAFT · INK
            </span>
          </div>

          <div data-hero-reveal className="col-span-7 flex justify-end">
            <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
              LITERARY CRAFT
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
