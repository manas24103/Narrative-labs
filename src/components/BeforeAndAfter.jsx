import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function BeforeAndAfter() {
  const [isRewritten, setIsRewritten] = useState(false);
  const sectionRef = useRef(null);
  const strikePathRef = useRef(null);
  const origTextRef = useRef(null);
  const rewrittenRef = useRef(null);
  const isFirstRender = useRef(true);

  // Gentle scroll reveal on the card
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
    }, section);

    return () => mm.revert();
  }, []);

  // Animate strike-through & reveal of rewritten line on toggle
  useLayoutEffect(() => {
    const strike = strikePathRef.current;
    const origText = origTextRef.current;
    const rewritten = rewrittenRef.current;
    if (!strike || !origText || !rewritten) return;

    const length = strike.getTotalLength();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      gsap.set(strike, { strokeDasharray: length, strokeDashoffset: length });
      gsap.set(rewritten, { opacity: 0, height: 0, overflow: 'hidden' });
      return;
    }

    if (reduceMotion) {
      gsap.set(strike, { strokeDasharray: length, strokeDashoffset: isRewritten ? 0 : length });
      gsap.set(origText, { opacity: isRewritten ? 0.5 : 1 });
      gsap.set(rewritten, {
        opacity: isRewritten ? 1 : 0,
        height: isRewritten ? 'auto' : 0,
        overflow: 'hidden',
      });
      return;
    }

    const tl = gsap.timeline();

    if (isRewritten) {
      gsap.set(strike, { strokeDasharray: length });
      tl.to(strike, { strokeDashoffset: 0, duration: 0.58, ease: 'power2.inOut' }, 0)
        .to(origText, { opacity: 0.45, duration: 0.45, ease: 'power2.out' }, 0.12)
        .to(
          rewritten,
          { height: 'auto', opacity: 1, duration: 0.55, ease: 'power2.out' },
          0.32
        );
    } else {
      tl.to(
        rewritten,
        { opacity: 0, height: 0, duration: 0.38, ease: 'power2.inOut' },
        0
      )
        .to(strike, { strokeDashoffset: length, duration: 0.36, ease: 'power2.inOut' }, 0.1)
        .to(origText, { opacity: 1, duration: 0.36, ease: 'power2.out' }, 0.12);
    }

    return () => tl.kill();
  }, [isRewritten]);

  return (
    <section
      ref={sectionRef}
      aria-label="Before and After"
      className="relative w-full bg-cream border-b border-taupe/45 px-5 sm:px-8 md:px-12 py-14 md:py-24 overflow-clip"
    >
      <div className="max-w-4xl mx-auto">
        <div
          data-reveal
          className="flex flex-wrap items-baseline justify-between gap-2 mb-8 md:mb-10"
        >
          <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
            08 · BEFORE AND AFTER
          </span>
          <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
            Illustrative example
          </span>
        </div>

        <div
          data-reveal
          className="bg-paper border border-taupe p-6 sm:p-10 md:p-12 flex flex-col gap-6"
        >
          {/* Original Line (Shown First) */}
          <div className="flex flex-col gap-3">
            <span className="font-note font-semibold text-[25px] leading-[1.05] text-ink">
              {isRewritten ? 'cut — sounds like everyone else' : 'draft · before'}
            </span>
            <p
              ref={origTextRef}
              className="relative font-display font-medium text-[clamp(22px,2.4vw,30px)] leading-[1.28] text-ink w-fit max-w-full"
            >
              <span>
                &ldquo;Thrilled to announce our company has reached another milestone!&rdquo;
              </span>
              {/* Hand-drawn strike line across the old sentence */}
              <svg
                aria-hidden="true"
                viewBox="0 0 680 28"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -left-1 -right-1 top-1/2 -translate-y-1/2 w-[calc(100%+8px)] h-7"
              >
                <path
                  ref={strikePathRef}
                  d="M 4 15 C 165 11, 355 18, 520 13 C 590 11, 640 15, 676 13"
                  stroke="#1E1B1A"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </p>
          </div>

          {/* Rewritten Line (Revealed on "Rewrite it") */}
          <div ref={rewrittenRef} aria-hidden={!isRewritten}>
            <div className="pt-6 border-t border-dashed border-taupe flex flex-col gap-3">
              <span className="font-note font-semibold text-[25px] leading-[1.05] text-ink">
                keep — this is the voice
              </span>
              <p className="font-display font-medium text-[clamp(25px,3.3vw,40px)] leading-[1.15] tracking-[-0.012em] text-ink">
                &ldquo;Three years ago, I nearly shut this company down. Here is what stopped
                me.&rdquo;
              </p>
            </div>
          </div>

          {/* Toggle Action */}
          <div className="pt-5 border-t border-dashed border-taupe flex flex-wrap items-center justify-between gap-4">
            <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
              {isRewritten ? 'REWRITTEN · AFTER' : 'ORIGINAL DRAFT'}
            </span>
            <button
              type="button"
              aria-pressed={isRewritten}
              onClick={() => setIsRewritten((prev) => !prev)}
              className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase border border-ink bg-cream text-ink px-6 py-3 rounded-none hover:bg-peach/45 transition-colors cursor-pointer"
            >
              {isRewritten ? 'Show original' : 'Rewrite it'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
