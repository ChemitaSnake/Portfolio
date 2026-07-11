import React from 'react';

/**
 * NavLink — a header navigation item (Inter 20 / medium). Black by
 * default; on hover it eases to lava magenta with an underline grow.
 * `active` keeps it filled. Renders as <a> when `href` is given.
 */
export function NavLink({ children, href, active = false, style = {}, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const on = hover || active;
  const Tag = href ? 'a' : 'span';

  return (
    <Tag
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        fontFamily: 'var(--font-sans)',
        fontWeight: 'var(--fw-medium)',
        fontSize: 'var(--fs-body-lg)',
        lineHeight: 'var(--lh-normal)',
        color: on ? 'var(--lava-magenta)' : 'var(--text-primary)',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        cursor: 'pointer',
        transition: 'color var(--dur) var(--ease-out)',
        ...style,
      }}
      {...rest}
    >
      {children}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          bottom: -4,
          height: 2,
          width: on ? '100%' : '0%',
          background: 'var(--lava-magenta)',
          transition: 'width var(--dur) var(--ease-out)',
        }}
      />
    </Tag>
  );
}
