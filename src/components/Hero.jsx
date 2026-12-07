import React from 'react';

/**
 * Hero component presenting the primary value proposition, action links,
 * and workspace illustration in a mobile-first responsive grid.
 */
export default function Hero({ eyebrow, headline, description, cta, secondary }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pt-8 pb-10 md:pt-14 md:pb-14 lg:pt-[60px] lg:pb-16"
    >
      <div className="layout-container grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] gap-8 md:gap-10 lg:gap-12 items-center">
        <div className="flex flex-col items-start">
          <p className="text-xs font-bold tracking-wider uppercase text-brand mb-3 md:mb-4">
            {eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="text-[36px] sm:text-[46px] lg:text-[58px] font-bold text-ink leading-[1.15] tracking-tight mb-5 md:mb-6 max-w-[560px]"
          >
            {headline}
          </h1>

          <p className="text-[15px] sm:text-base lg:text-[18px] text-muted leading-relaxed mb-7 md:mb-8 max-w-[480px]">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <a href="#features" className="btn-primary">
              {cta}
            </a>
            <a href="#about" className="btn-secondary">
              {secondary}
            </a>
          </div>
        </div>

        <div className="w-full">
          <img
            src="/assets/workspace.svg"
            alt="Meera Works workspace preview showing a weekly workflow chart and completed task checklist"
            width={560}
            height={360}
            className="w-full max-w-[560px] h-auto mx-auto lg:mx-0 block rounded-[28px]"
          />
        </div>
      </div>
    </section>
  );
}
