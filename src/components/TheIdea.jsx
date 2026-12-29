import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import manuscriptDetail from '../../assets/manuscript-detail.jpg';

export default function TheIdea() {
  const sectionRef = useRef(null);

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
        stagger: 0.09,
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

  return (
    <section
      ref={sectionRef}
      id="the-idea"
      aria-labelledby="the-idea-heading"
      className="relative w-full bg-cream border-b border-taupe/45 px-5 sm:px-8 md:px-12 py-14 md:py-24 overflow-clip"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-10 items-center">
        {/* Left Margin Column */}
        <div data-reveal className="md:col-span-2 flex flex-col md:items-end gap-2">
          <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
            05 · THE IDEA
          </span>
          <span className="font-note font-semibold text-[24px] leading-[1.05] text-ink">
            editorial note
          </span>
        </div>

        {/* Centre Essay Column */}
        <div data-reveal className="md:col-span-6 flex flex-col justify-center gap-5 md:gap-6">
          <h2
            id="the-idea-heading"
            className="font-display font-medium text-ink tracking-[-0.02em] leading-[1.06] text-[clamp(32px,4.6vw,60px)]"
          >
            Not more content. More of{' '}
            <span className="font-note font-semibold text-[1.22em] leading-[0.88] inline-block">
              you.
            </span>
          </h2>
          <p className="font-body font-normal text-ink text-[clamp(16px,1.35vw,18px)] leading-[1.6] max-w-[54ch]">
            You have the experience, the opinions and the stories. Narrative Labs helps you put
            them into words that still sound like you.
          </p>
        </div>

        {/* Right Visual Column: Torn Manuscript on Paper Sheet */}
        <div data-reveal className="md:col-span-4 flex items-center justify-center">
          <div className="bg-paper border border-taupe p-4 w-full max-w-sm">
            <img
              src={manuscriptDetail}
              alt="Torn manuscript sheet in daylight"
              loading="lazy"
              className="w-full h-64 md:h-72 object-cover photo-daylight"
            />
            <p className="font-note font-semibold text-[22px] leading-[1.05] text-ink mt-2.5 text-right">
              still in your voice
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
