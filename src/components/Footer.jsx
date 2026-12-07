import React from 'react';

/**
 * Footer component serving as the closing brand band and #about anchor target.
 */
export default function Footer({ text }) {
  return (
    <footer id="about" className="bg-ink text-white mt-auto">
      <div className="layout-container min-h-[78px] py-6 flex items-center">
        <p className="text-sm font-normal text-white">{text}</p>
      </div>
    </footer>
  );
}
