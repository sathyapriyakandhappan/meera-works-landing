import React from 'react';

/**
 * Features component displaying the section heading and a responsive
 * Flexbox/Grid collection of feature cards rendered DRY from content data.
 */
export default function Features({ heading, features = [] }) {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="pt-4 pb-14 md:pt-8 md:pb-20 lg:pt-10 lg:pb-24"
    >
      <div className="layout-container">
        <h2
          id="features-heading"
          className="text-[25px] sm:text-[30px] lg:text-[34px] font-bold text-ink leading-tight mb-6 lg:mb-8 max-w-[600px]"
        >
          {heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-[30px]">
          {features.map((feature) => (
            <article key={feature.number} className="feature-card">
              <span className="text-[13px] font-bold text-brand mb-2">
                {feature.number}
              </span>
              <h3 className="text-[20px] font-bold text-ink leading-snug mb-2">
                {feature.title}
              </h3>
              <p className="text-[14px] sm:text-[15px] text-muted leading-relaxed">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
