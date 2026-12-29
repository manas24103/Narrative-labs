import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const OLD_QUOTE = '\u201CThrilled to announce our company has reached another milestone!\u201D';

export default function BeforeAndAfter() {
  const [isRewritten, setIsRewritten] = useState(false);
  const [strikeLines, setStrikeLines] = useState([]);
  const sectionRef = useRef(null);
  const origParaRef = useRef(null);
  const origSpanRef = useRef(null);
  const strikeSvgRef = useRef(null);
  const rewrittenRef = useRef(null);
  const isFirstRender = useRef(true);

  // Measure every rendered visual line of the old sentence so the strike hits the middle of EVERY line
  const measureStrikeLines = useCallback(() => {
    const para = origParaRef.current;
    const span = origSpanRef.current;
    if (!para || !span) return;

    const paraRect = para.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(span);
    const rects = Array.from(range.getClientRects()).filter((r) => r.width > 2 && r.height > 2);

    // Group fragments belonging to the same visual line
    const grouped = [];
    rects.forEach((r) => {
      const existing = grouped.find((g) => Math.abs(g.midY - (r.top + r.height / 2)) < r.height * 0.45);
      if (existing) {
        existing.left = Math.min(existing.left, r.left);
        existing.right = Math.max(existing.right, r.right);
        existing.top = Math.min(existing.top, r.top);
        existing.bottom = Math.max(existing.bottom, r.bottom);
        existing.midY = (existing.top + existing.bottom) / 2;
      } else {
        grouped.push({
          left: r.left,
          right: r.right,
          top: r.top,
          bottom: r.bottom,
          midY: r.top + r.height / 2,
        });
      }
    });

    const lines = grouped.map((g, i) => {
      const x1 = Math.max(0, g.left - paraRect.left - 3);
      const x2 = Math.min(paraRect.width + 6, g.right - paraRect.left + 4);
      // Slight optical adjustment (53% of line box height hits right through the lowercase x-height middle)
      const y = g.top - paraRect.top + (g.bottom - g.top) * 0.53;
      const midX = (x1 + x2) / 2;
      const bow = i % 2 === 0 ? -1.4 : 1.2;
      return {
        id: i,
        d: `M ${x1.toFixed(1)} ${(y + 0.6).toFixed(1)} Q ${midX.toFixed(1)} ${(y + bow).toFixed(1)} ${x2.toFixed(1)} ${(y - 0.5).toFixed(1)}`,
      };
    });

    setStrikeLines(lines);
  }, []);

  useEffect(() => {
    measureStrikeLines();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureStrikeLines);
    }

    const observer = new ResizeObserver(() => measureStrikeLines());
    if (origParaRef.current) observer.observe(origParaRef.current);
    window.addEventListener('resize', measureStrikeLines);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureStrikeLines);
    };
  }, [measureStrikeLines]);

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

  // Keep SVG dash state synced whenever lines re-measure on resize
  useLayoutEffect(() => {
    const svg = strikeSvgRef.current;
    if (!svg) return;
    const paths = Array.from(svg.querySelectorAll('path'));
    paths.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, {
        strokeDasharray: len,
        strokeDashoffset: isRewritten ? 0 : len,
      });
    });
  }, [strikeLines]);

  // Animate strike-through across EVERY line & reveal rewritten line on toggle
  useLayoutEffect(() => {
    const svg = strikeSvgRef.current;
    const origPara = origParaRef.current;
    const rewritten = rewrittenRef.current;
    if (!svg || !origPara || !rewritten) return;

    const paths = Array.from(svg.querySelectorAll('path'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(rewritten, { opacity: 0, height: 0, overflow: 'hidden' });
      return;
    }

    if (reduceMotion) {
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: isRewritten ? 0 : len });
      });
      gsap.set(origPara, { opacity: isRewritten ? 0.5 : 1 });
      gsap.set(rewritten, {
        opacity: isRewritten ? 1 : 0,
        height: isRewritten ? 'auto' : 0,
        overflow: 'hidden',
      });
      return;
    }

    const tl = gsap.timeline();

    if (isRewritten) {
      paths.forEach((p, i) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len });
        tl.to(
          p,
          { strokeDashoffset: 0, duration: 0.42, ease: 'power2.inOut' },
          i * 0.16
        );
      });

      const revealAt = Math.max(0.28, paths.length * 0.16 + 0.14);
      tl.to(origPara, { opacity: 0.46, duration: 0.42, ease: 'power2.out' }, 0.12)
        .to(
          rewritten,
          { height: 'auto', opacity: 1, duration: 0.52, ease: 'power2.out' },
          revealAt
        );
    } else {
      tl.to(
        rewritten,
        { opacity: 0, height: 0, duration: 0.36, ease: 'power2.inOut' },
        0
      )
        .to(
          paths.slice().reverse(),
          {
            strokeDashoffset: (_, el) => el.getTotalLength(),
            duration: 0.28,
            stagger: 0.08,
            ease: 'power2.inOut',
          },
          0.08
        )
        .to(origPara, { opacity: 1, duration: 0.36, ease: 'power2.out' }, 0.12);
    }

    return () => tl.kill();
  }, [isRewritten]);

  return (
    <section
      ref={sectionRef}
      aria-label="Before and After"
      className="relative w-full bg-cream md:border-b md:border-solid md:border-taupe/45 pl-[52px] pr-5 sm:px-8 md:px-12 py-12 md:py-24 overflow-clip"
    >
      <div className="relative z-10 max-w-4xl mx-auto">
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
              ref={origParaRef}
              className="relative font-display font-medium text-[clamp(22px,2.4vw,30px)] leading-[1.32] text-ink max-w-full"
            >
              <span ref={origSpanRef}>{OLD_QUOTE}</span>
              {/* Hand-drawn strike line through the middle of EVERY wrapped line */}
              <svg
                ref={strikeSvgRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
              >
                {strikeLines.map((line) => (
                  <path
                    key={line.id}
                    d={line.d}
                    fill="none"
                    stroke="#1E1B1A"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                ))}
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
