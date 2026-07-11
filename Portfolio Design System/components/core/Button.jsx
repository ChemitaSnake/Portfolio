import React from 'react';

/**
 * Button — the portfolio's primary action control.
 * Solid black primary / soft-grey secondary, 8px radius, subtle shadow.
 * A `glass` variant applies the crystal-clear motif for use over imagery.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  full = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { padding: '14px 24px', fontSize: 'var(--fs-body)' },
    md: { padding: '16px 32px', fontSize: 'var(--fs-body-lg)' },
    lg: { padding: '20px 32px', fontSize: 'var(--fs-lead)' },
  };

  const variants = {
    primary: {
      background: 'var(--btn-primary-bg)',
      color: 'var(--btn-primary-text)',
      boxShadow: 'var(--shadow-sm)',
    },
    secondary: {
      background: 'var(--btn-secondary-bg)',
      color: 'var(--btn-secondary-text)',
      boxShadow: 'var(--shadow-sm)',
    },
    accent: {
      background: 'var(--lava-magenta)',
      color: 'var(--white)',
      boxShadow: '0 6px 18px rgba(245,2,114,0.35)',
    },
    glass: {
      background: 'var(--glass-fill-strong)',
      color: 'var(--white)',
      border: '1px solid var(--glass-border)',
      backdropFilter: 'blur(var(--glass-blur)) saturate(var(--glass-saturate))',
      WebkitBackdropFilter: 'blur(var(--glass-blur)) saturate(var(--glass-saturate))',
      boxShadow: 'var(--glass-shadow)',
    },
  };

  return (
    <button
      type="button"
      disabled={disabled}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-xs)',
        width: full ? '100%' : 'auto',
        borderRadius: 'var(--radius)',
        border: variants[variant].border || 'none',
        fontFamily: 'var(--font-sans)',
        fontWeight: 'var(--fw-medium)',
        lineHeight: 'var(--lh-normal)',
        whiteSpace: 'nowrap',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        transition: 'transform var(--dur-fast) var(--ease-out), filter var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out)',
        ...sizes[size],
        ...variants[variant],
        ...style,
      }}
      onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.97)'; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'none'; }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.filter = 'brightness(1.08)'; }}
      {...rest}
    >
      {children}
    </button>
  );
}
