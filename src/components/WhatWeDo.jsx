import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import pressedBotanical from '../../assets/pressed-botanical.jpg';

const SERVICES = [
  {
    title: 'LinkedIn ghostwriting',
    body: 'Posts written from your stories, in your way of speaking.',
  },
  {
    title: 'Personal branding strategy',
    body: 'What you want to be known for, and how to say it consistently.',
  },
  {
    title: 'Voice discovery',
    body: 'Conversations that draw out your experiences, beliefs and tone.',
  },
];

export default function WhatWeDo() {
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
      id="what-we-do"
      aria-labelledby="what-we-do-heading"
      className="relative w-full bg-cream border-b border-taupe/45 px-5 sm:px-8 md:px-12 py-14 md:py-24 overflow-clip"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-10">
        {/* Left Column: Headline + Pressed Botanical Specimen */}
        <div className="md:col-span-5 flex flex-col justify-between gap-8">
          <div data-reveal className="flex flex-col gap-4">
            <span className="font-label font-light text-[11px] leading-[1.3] tracking-editorial uppercase text-ink">
              09 · WHAT WE DO
            </span>
            <h2
              id="what-we-do-heading"
              className="font-display font-medium text-ink tracking-[-0.02em] leading-[1.06] text-[clamp(32px,4.5vw,60px)]"
            >
              One voice:{' '}
              <span className="font-note font-semibold text-[1.22em] leading-[0.88] inline-block">
                yours.
              </span>
            </h2>
          </div>

          <div data-reveal className="w-full max-w-xs bg-paper border border-taupe p-1.5">
            <img
              src={pressedBotanical}
              alt="Pressed botanical specimen in daylight"
              loading="lazy"
              className="w-full h-64 md:h-72 object-cover photo-daylight"
            />
          </div>
        </div>

        {/* Right Column: 3 Open Editorial Entries (No Cards) */}
        <div className="md:col-span-7 flex flex-col justify-center gap-8 md:gap-10">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              data-reveal
              className="pb-6 border-b border-dashed border-taupe"
            >
              <h3 className="font-display font-medium text-[clamp(26px,2.8vw,40px)] leading-[1.12] tracking-[-0.012em] text-ink mb-2">
                {service.title}
              </h3>
              <p className="font-body font-normal text-[clamp(16px,1.35vw,18px)] leading-[1.6] text-ink max-w-[54ch]">
                {service.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
