/* Reusable mobile-only (<768px) dashed proof-sheet grid:
   two vertical rails near the edges, horizontal top seam, and ink dots at intersections.
   Desktop (>=768px) is completely unaffected (md:hidden). */
export default function MobileGridOverlay({ bottomDots = false, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`md:hidden pointer-events-none absolute inset-0 z-[2] ${className}`}
    >
      {/* Vertical dashed rails near left and right edges */}
      <span className="absolute inset-y-0 left-4 border-l border-dashed border-taupe" />
      <span className="absolute inset-y-0 right-4 border-r border-dashed border-taupe" />

      {/* Top intersection ink dots (sitting on each section's horizontal seam) */}
      <span className="absolute top-0 left-4 w-[6px] h-[6px] bg-ink -translate-x-1/2 -translate-y-1/2" />
      <span className="absolute top-0 right-4 w-[6px] h-[6px] bg-ink translate-x-1/2 -translate-y-1/2" />

      {bottomDots && (
        <>
          <span className="absolute bottom-0 left-4 w-[6px] h-[6px] bg-ink -translate-x-1/2 translate-y-1/2" />
          <span className="absolute bottom-0 right-4 w-[6px] h-[6px] bg-ink translate-x-1/2 translate-y-1/2" />
        </>
      )}
    </div>
  );
}
