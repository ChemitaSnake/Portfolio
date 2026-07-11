import React from 'react';

const SCALE = {
  display: { fontFamily: 'var(--font-sans)', fontWeight: 'var(--fw-bold)', fontSize: 'var(--fs-display)', lineHeight: 'var(--lh-tight)', letterSpacing: 'var(--ls-display)' },
  h1:      { fontFamily: 'var(--font-sans)', fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-h1)', lineHeight: 'var(--lh-tight)', letterSpacing: 'var(--ls-display)' },
  h2:      { fontFamily: 'var(--font-sans)', fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-h2)', lineHeight: 'var(--lh-snug)' },
  h3:      { fontFamily: 'var(--font-sans)', fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-h3)', lineHeight: 'var(--lh-normal)' },
  lead:    { fontFamily: 'var(--font-sans)', fontWeight: 'var(--fw-medium)', fontSize: 'var(--fs-lead)', lineHeight: 'var(--lh-normal)' },
};

/**
 * Heading — the portfolio's type scale in one component. Renders the
 * matching semantic tag (display→h1, h1→h1, h2→h2, …). Use `display`
 * with `brand` to switch to the Eternalo display face for hero titles.
 */
export function Heading({ level = 'h1', brand = false, muted = false, as, children, style = {}, ...rest }) {
  const tagMap = { display: 'h1', h1: 'h1', h2: 'h2', h3: 'h3', lead: 'p' };
  const Tag = as || tagMap[level] || 'h2';
  return (
    <Tag
      style={{
        margin: 0,
        color: muted ? 'var(--text-muted)' : 'var(--text-primary)',
        textWrap: 'balance',
        ...SCALE[level],
        ...(brand ? { fontFamily: 'var(--font-display)' } : null),
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
