import React, { useMemo, useState } from 'react';

function escapeXml(unsafe) {
  return String(unsafe)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function productPlaceholderSvg({ name, category }) {
  const title = escapeXml(name || 'Product');
  const subtitle = escapeXml(category || 'Collection');

  // Soft “studio card” look with subtle grid + highlight.
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1600" viewBox="0 0 1200 1600">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b1220"/>
      <stop offset="0.55" stop-color="#070b14"/>
      <stop offset="1" stop-color="#03050a"/>
    </linearGradient>
    <radialGradient id="glow" cx="30%" cy="20%" r="65%">
      <stop offset="0" stop-color="#6366f1" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M 64 0 H 0 V 64" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="2"/>
    </pattern>
    <linearGradient id="stripe" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#22d3ee" stop-opacity="0.9"/>
      <stop offset="0.5" stop-color="#6366f1" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#a855f7" stop-opacity="0.9"/>
    </linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="18" result="b"/>
      <feMerge>
        <feMergeNode in="b"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <rect width="1200" height="1600" fill="url(#bg)"/>
  <rect width="1200" height="1600" fill="url(#glow)"/>
  <rect width="1200" height="1600" fill="url(#grid)" opacity="0.55"/>

  <g opacity="0.8" filter="url(#soft)">
    <circle cx="980" cy="240" r="190" fill="rgba(34,211,238,0.10)"/>
    <circle cx="310" cy="540" r="260" fill="rgba(168,85,247,0.10)"/>
    <circle cx="780" cy="980" r="320" fill="rgba(99,102,241,0.09)"/>
  </g>

  <rect x="90" y="120" width="1020" height="18" rx="9" fill="url(#stripe)" opacity="0.9"/>

  <g>
    <text x="110" y="1340" fill="rgba(255,255,255,0.90)"
      font-family="system-ui, -apple-system, Segoe UI, Roboto, Arial"
      font-size="72" font-weight="900" letter-spacing="2">${title.toUpperCase()}</text>
    <text x="110" y="1425" fill="rgba(255,255,255,0.55)"
      font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace"
      font-size="30" font-weight="800" letter-spacing="6">${subtitle.toUpperCase()} • 3D STUDIO READY</text>
  </g>

  <g opacity="0.9">
    <text x="110" y="220" fill="rgba(255,255,255,0.25)"
      font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace"
      font-size="26" font-weight="800" letter-spacing="8">NEXUSSPORTS</text>
    <text x="110" y="270" fill="rgba(255,255,255,0.22)"
      font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace"
      font-size="22" font-weight="800" letter-spacing="8">COLLECTIONS</text>
  </g>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function ProductImage({
  product,
  src,
  alt,
  className,
  imgClassName,
  crossOrigin = 'anonymous',
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const placeholder = useMemo(
    () => productPlaceholderSvg({ name: product?.name, category: product?.category }),
    [product?.name, product?.category]
  );

  const showRemote = Boolean(src) && !errored;

  // The placeholder should stay crisp/visible; the photo layer can have dramatic effects.
  const placeholderClassName = 'w-full h-full object-cover';
  const photoClassName = imgClassName || 'w-full h-full object-cover';

  return (
    <div className={className} style={{ position: 'relative' }}>
      {/* Always-visible placeholder (related to product name/category) */}
      <img
        src={placeholder}
        alt={alt}
        className={placeholderClassName}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'none' }}
      />

      {/* Remote image overlays placeholder when it loads */}
      {showRemote && (
        <img
          src={src}
          alt={alt}
          crossOrigin={crossOrigin}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={photoClassName}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 500ms ease',
          }}
        />
      )}
    </div>
  );
}

