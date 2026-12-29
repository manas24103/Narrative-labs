export default function Footer() {
  return (
    <footer className="relative w-full bg-cream border-t border-taupe/45 md:border-dashed md:border-taupe pl-[52px] pr-5 sm:px-8 md:px-12 py-6 flex flex-wrap items-center justify-between gap-3 overflow-clip">
      <span aria-hidden="true" className="md:hidden pointer-events-none absolute inset-y-0 left-9 border-l border-[#DDB4CE]/85" />

      <span className="font-label font-light text-[12px] leading-[1.35] tracking-editorial uppercase text-ink">
        NARRATIVE LABS
      </span>
      <span className="font-note font-semibold text-[22px] leading-[1.05] text-ink">
        writing, voice, care
      </span>
    </footer>
  );
}
