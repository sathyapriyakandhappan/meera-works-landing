import React from 'react';
import content from './content.json';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import Footer from './components/Footer.jsx';

/**
 * Root single-page application layout composed of four semantic sections:
 * Header, Hero, Features, and Footer.
 */
export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header brand={content.brand} navItems={content.nav} />

      <main id="main-content" className="flex-1">
        <Hero
          eyebrow={content.eyebrow}
          headline={content.headline}
          description={content.description}
          cta={content.cta}
          secondary={content.secondary}
        />

        <Features
          heading={content.featureHeading}
          features={content.features}
        />
      </main>

      <Footer text={content.footer} />
    </div>
  );
}
