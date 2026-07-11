import React from 'react';

/**
 * GlassPanel — the "crystal clear" motif: a frosted, translucent surface
 * with a bright top highlight, saturated backdrop blur, and a fine white
 * hairline. Designed to sit over imagery or the LavaLamp backdrop.
 */
export function GlassPanel({
  children,
  tint = 'clear',
  radius = 'glass',
  blur = 18,
  padding = 'var(--space-sm)',
  highlight = true,
  style = {},
  ...rest
}) {
  const tints = {
    clear:   'rgba(255,255,255,0.10)',
    frost:   'rgba(255,255,255,0.22)',
    magenta: 'rgba(245,2,114,0.18)',
    teal:    'rgba(49,193,175,0.18)',
    violet:  'rgba(30,2,86,0.28)',
  };
  const radii = { glass: 'var(--radius-glass)', md: 'var(--radius)', lg: 'var(--radius-lg)', pill: 'var(--radius-pill)' };

  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding,
        borderRadius: radii[radius] || radius,
        background: tints[tint] || tint,
        border: '1px solid var(--glass-border)',
        backdropFilter: `blur(${blur}px) saturate(var(--glass-saturate))`,
        WebkitBackdropFilter: `blur(${blur}px) saturate(var(--glass-saturate))`,
        boxShadow: 'var(--glass-shadow)',
        color: 'var(--white)',
        ...style,
      }}
      {...rest}
    >
      {highlight && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            background: 'var(--glass-highlight)',
            pointerEvents: 'none',
            opacity: 0.9,
          }}
        />
      )}
      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
}
