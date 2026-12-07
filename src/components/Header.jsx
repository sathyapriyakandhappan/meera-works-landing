import React, { useEffect, useRef, useState } from 'react';

// Map navigation labels from content.json to page section anchors
const NAV_HREF_MAP = {
  Home: '#home',
  Features: '#features',
  About: '#about',
};

/**
 * Header component rendering the brand logo and responsive navigation.
 * Collapses into a keyboard-accessible mobile menu below the md breakpoint.
 */
export default function Header({ brand, navItems = [] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleButtonRef = useRef(null);

  // Close mobile menu on Escape key and restore focus to the toggle button
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const links = navItems.map((label) => ({
    label,
    href: NAV_HREF_MAP[label] || `#${label.toLowerCase()}`,
  }));

  return (
    <header className="bg-white w-full">
      <div className="layout-container h-20 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex items-center shrink-0 rounded-lg focus-ring"
          aria-label={`${brand} home`}
        >
          <img
            src="/assets/logo.svg"
            alt={`${brand} logo`}
            width={220}
            height={48}
            className="h-10 sm:h-12 w-auto"
          />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-10 lg:gap-14">
          {links.map((item) => (
            <a key={item.label} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu toggle button */}
        <button
          ref={toggleButtonRef}
          type="button"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-ink hover:bg-canvas focus-ring"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? (
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              className="w-7 h-6"
              viewBox="0 0 25 20"
              fill="none"
              aria-hidden="true"
            >
              <rect x="0" y="1" width="25" height="3" rx="1" fill="currentColor" />
              <rect x="0" y="9" width="25" height="3" rx="1" fill="currentColor" />
              <rect x="0" y="17" width="25" height="3" rx="1" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>

      {/* Collapsible mobile navigation panel */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-borderLine"
        >
          <ul className="layout-container py-3 flex flex-col gap-1">
            {links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="block py-2.5 px-2 text-base text-ink hover:text-brand hover:bg-canvas rounded-lg transition-colors focus-ring"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
