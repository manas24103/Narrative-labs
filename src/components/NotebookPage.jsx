import { useEffect, useRef, useState } from 'react';

const TINT_CLASSES = {
  cream: 'bg-cream',
  blush: 'bg-[#f6eef2] md:bg-cream',
  aqua: 'bg-[#edf4f3] md:bg-cream',
  peach: 'bg-[#f7efe5] md:bg-cream',
};

const HEADER_HEIGHT = 53;

/**
 * Wraps each section so on mobile (<768px) it behaves like a physical paper page
 * in a writer's pocket notebook:
 * - Soft alternating paper tint + soft top-edge shadow
 * - Thin blush left margin line with a small handwritten page number
 * - Sticky stacking where pages taller than the viewport scroll completely
 *   before the next page slides up over them
 * On desktop (>=768px), it is completely transparent/static so desktop stays unchanged.
 */
export default function NotebookPage({
  pageNumber,
  tint = 'cream',
  zIndex = 10,
  isFirst = false,
  children,
}) {
  const wrapperRef = useRef(null);
  const [stickyTop, setStickyTop] = useState(HEADER_HEIGHT);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const update = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) return;

      const vh = window.innerHeight;
      const pageH = el.offsetHeight;
      // Short page pins below sticky header; tall page scrolls fully to bottom before next covers it
      const nextTop = Math.min(HEADER_HEIGHT, vh - pageH);
      setStickyTop(nextTop);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const tintClass = TINT_CLASSES[tint] || TINT_CLASSES.cream;

  return (
    <div
      ref={wrapperRef}
      data-notebook-page={pageNumber}
      style={
        isMobile
          ? {
              position: 'sticky',
              top: `${stickyTop}px`,
              zIndex,
            }
          : undefined
      }
      className={`notebook-page relative w-full ${tintClass} ${
        isFirst
          ? ''
          : 'shadow-[0_-10px_26px_rgba(30,27,26,0.08)] md:shadow-none border-t border-taupe/35 md:border-t-0'
      }`}
    >
      {/* Mobile-only left blush margin line & handwritten page number */}
      <div aria-hidden="true" className="md:hidden pointer-events-none absolute inset-0 z-[25]">
        <span className="absolute inset-y-0 left-9 border-l border-[#DDB4CE]/85" />
        <span className="absolute top-3.5 left-0 w-9 pr-1.5 text-right font-note font-semibold text-[13px] leading-none text-ink/55">
          {pageNumber}
        </span>
      </div>

      {children}
    </div>
  );
}
