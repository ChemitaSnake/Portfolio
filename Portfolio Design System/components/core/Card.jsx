import React from 'react';

/**
 * Card — the portfolio's work/project card: a rounded image over a
 * title + muted caption, stacked with 24px gap (exact source spec).
 * `glass` overlays the caption on a crystal panel for lava backdrops.
 */
export function Card({
  image,
  title = 'Project title',
  caption = '',
  ratio = '1 / 1',
  glass = false,
  onClick,
  style = {},
  ...rest
}) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-s)',
        width: '100%',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
      {...rest}
    >
      <div
        style={{
          position: 'relative',
          aspectRatio: ratio,
          width: '100%',
          overflow: 'hidden',
          borderRadius: 'var(--radius)',
          background: image
            ? `url(${image}) center / cover no-repeat`
            : 'var(--surface-100)',
          transition: 'transform var(--dur) var(--ease-out)',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.015)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-4)',
          padding: glass ? 'var(--space-16)' : 0,
          borderRadius: glass ? 'var(--radius-glass)' : 0,
          background: glass ? 'var(--glass-fill-strong)' : 'transparent',
          backdropFilter: glass ? 'blur(var(--glass-blur)) saturate(var(--glass-saturate))' : 'none',
          WebkitBackdropFilter: glass ? 'blur(var(--glass-blur)) saturate(var(--glass-saturate))' : 'none',
          border: glass ? '1px solid var(--glass-border)' : 'none',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 'var(--fw-medium)',
            fontSize: 'var(--fs-lead)',
            lineHeight: 'var(--lh-normal)',
            color: glass ? 'var(--white)' : 'var(--text-primary)',
          }}
        >
          {title}
        </span>
        {caption && (
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 'var(--fw-regular)',
              fontSize: 'var(--fs-body-lg)',
              lineHeight: 'var(--lh-normal)',
              color: glass ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)',
              whiteSpace: 'pre-line',
            }}
          >
            {caption}
          </span>
        )}
      </div>
    </div>
  );
}
