import React from 'react';

/**
 * IconButton — 40×40 rounded-4 icon target, as used for the social row
 * in the footer. Pass an SVG path via `src` (rendered as a recolorable
 * mask) or arbitrary `children`. Muted grey by default; on hover it
 * settles to full black, or to a lava tint when `accent` is set.
 */
export function IconButton({
  src,
  label = 'icon',
  accent = null,
  size = 40,
  style = {},
  children,
  ...rest
}) {
  const icon = 24;
  const hoverColor = accent ? `var(--lava-${accent})` : 'var(--black)';

  return (
    <button
      type="button"
      aria-label={label}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        padding: 0,
        borderRadius: 'var(--radius-icon)',
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        color: 'var(--grey-500)',
        transition: 'color var(--dur) var(--ease-out), background var(--dur) var(--ease-out)',
        ...style,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.color = hoverColor; e.currentTarget.style.background = 'var(--surface-100)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--grey-500)'; e.currentTarget.style.background = 'transparent'; }}
      {...rest}
    >
      {src ? (
        <span
          aria-hidden="true"
          style={{
            display: 'block',
            width: icon,
            height: icon,
            background: 'currentColor',
            WebkitMaskImage: `url(${src})`,
            maskImage: `url(${src})`,
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
          }}
        />
      ) : children}
    </button>
  );
}
