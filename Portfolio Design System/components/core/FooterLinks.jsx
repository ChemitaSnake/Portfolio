import React from 'react';

/**
 * FooterLinks — a right-aligned column of footer link items (the
 * "Items" group from the source footer: a heading over stacked links,
 * 24px gap). Links ease to lava magenta on hover.
 */
export function FooterLinks({ heading, links = [], align = 'flex-end', style = {}, ...rest }) {
  return (
    <nav
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-s)',
        alignItems: align,
        ...style,
      }}
      {...rest}
    >
      {heading && (
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 'var(--fw-semibold)',
            fontSize: 'var(--fs-body-lg)',
            lineHeight: 'var(--lh-normal)',
            color: 'var(--text-primary)',
          }}
        >
          {heading}
        </span>
      )}
      {links.map((l, i) => {
        const label = typeof l === 'string' ? l : l.label;
        const href = typeof l === 'string' ? undefined : l.href;
        return (
          <a
            key={i}
            href={href}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--lava-magenta)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--grey-500)'; }}
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 'var(--fw-medium)',
              fontSize: 'var(--fs-body-lg)',
              lineHeight: 'var(--lh-normal)',
              color: 'var(--grey-500)',
              textDecoration: 'none',
              cursor: 'pointer',
              transition: 'color var(--dur) var(--ease-out)',
            }}
          >
            {label}
          </a>
        );
      })}
    </nav>
  );
}
