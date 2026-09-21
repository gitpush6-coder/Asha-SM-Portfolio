import React from 'react';

/**
 * Official AASHA-SM TECHNOLOGIES Horizontal Logo Component
 * Directly uses the official uploaded brand asset.
 * Preserves exact geometries, facet bevels, chevrons, and official typography.
 */
export default function AashaLogo({
  height = 36,
  theme = 'dark',
  className = '',
  style = {}
}) {
  const isLight = theme === 'light';
  // Use transparent dark-text asset for light theme, or white-text asset for dark theme
  const logoSrc = isLight ? '/aasha-logo-transparent.png' : '/aasha-logo-horizontal.png';

  return (
    <img
      src={logoSrc}
      alt="AASHA SM TECHNOLOGIES"
      height={height}
      className={`select-none ${className}`}
      style={{
        height: `${height}px`,
        width: 'auto',
        display: 'block',
        objectFit: 'contain',
        ...style
      }}
    />
  );
}
