import React from 'react';

/**
 * LavaLamp — a trippy, slow-drifting lava-lamp backdrop built from the
 * brand palette (magenta / teal / green / violet / sand). Large blurred
 * metaballs morph and float behind content. Purely decorative; place it
 * as an absolutely-filled layer and lay content above with a glass panel.
 *
 * Respects prefers-reduced-motion (blobs hold still).
 */
export function LavaLamp({
  intensity = 1,
  blur = 60,
  speed = 1,
  grain = true,
  style = {},
  ...rest
}) {
  React.useEffect(() => {
    if (document.getElementById('ds-lavalamp-kf')) return;
    const s = document.createElement('style');
    s.id = 'ds-lavalamp-kf';
    s.textContent = `
      @keyframes ds-lava-a { 0%{transform:translate(0,0) scale(1)} 33%{transform:translate(18%,12%) scale(1.25)} 66%{transform:translate(-12%,20%) scale(0.9)} 100%{transform:translate(0,0) scale(1)} }
      @keyframes ds-lava-b { 0%{transform:translate(0,0) scale(1)} 33%{transform:translate(-20%,14%) scale(1.15)} 66%{transform:translate(14%,-16%) scale(1.3)} 100%{transform:translate(0,0) scale(1)} }
      @keyframes ds-lava-c { 0%{transform:translate(0,0) scale(1)} 50%{transform:translate(16%,-18%) scale(1.35)} 100%{transform:translate(0,0) scale(1)} }
      @keyframes ds-lava-hue { 0%{filter:hue-rotate(0deg)} 100%{filter:hue-rotate(30deg)} }
      @media (prefers-reduced-motion: reduce){ .ds-lava-blob{animation:none !important} }
    `;
    document.head.appendChild(s);
  }, []);

  const blob = (color, size, top, left, anim, dur) => ({
    position: 'absolute',
    top, left,
    width: size, height: size,
    borderRadius: '50%',
    background: `radial-gradient(circle at 35% 35%, ${color}, transparent 70%)`,
    opacity: 0.85 * intensity,
    filter: `blur(${blur}px)`,
    animation: `${anim} ${dur / speed}s ease-in-out infinite`,
    willChange: 'transform',
  });

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: 'var(--lava-violet)',
        ...style,
      }}
      {...rest}
    >
      <div style={{ position: 'absolute', inset: '-20%', animation: `ds-lava-hue ${24 / speed}s linear infinite alternate` }}>
        <div className="ds-lava-blob" style={blob('var(--lava-magenta)', '46%', '4%', '8%', 'ds-lava-a', 18)} />
        <div className="ds-lava-blob" style={blob('var(--lava-teal)', '40%', '38%', '52%', 'ds-lava-b', 22)} />
        <div className="ds-lava-blob" style={blob('var(--lava-green)', '38%', '54%', '10%', 'ds-lava-c', 26)} />
        <div className="ds-lava-blob" style={blob('var(--lava-magenta)', '34%', '58%', '58%', 'ds-lava-b', 20)} />
        <div className="ds-lava-blob" style={blob('var(--lava-sand)', '30%', '10%', '60%', 'ds-lava-a', 28)} />
      </div>
      {grain && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.06,
            mixBlendMode: 'overlay',
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      )}
    </div>
  );
}
