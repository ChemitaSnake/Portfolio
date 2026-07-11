import React from 'react';

/**
 * Input — labelled text field (exact source spec: 8px gap, 1px inset
 * #e0e0e0 border, 8px radius, 12/16 padding, subtle shadow). Supports
 * single line and multiline (textarea). Focus ring uses lava magenta.
 */
export function Input({
  label,
  placeholder = '',
  value,
  onChange,
  multiline = false,
  rows = 4,
  type = 'text',
  style = {},
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);

  const fieldStyle = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '12px 16px',
    borderRadius: 'var(--radius)',
    background: 'var(--white)',
    border: 'none',
    boxShadow: focused
      ? 'inset 0 0 0 1.5px var(--lava-magenta), 0 0 0 4px rgba(245,2,114,0.12)'
      : 'var(--shadow-input)',
    fontFamily: 'var(--font-sans)',
    fontWeight: 'var(--fw-medium)',
    fontSize: 'var(--fs-body)',
    lineHeight: 'var(--lh-normal)',
    color: 'var(--text-primary)',
    outline: 'none',
    resize: multiline ? 'vertical' : 'none',
    transition: 'box-shadow var(--dur) var(--ease-out)',
  };

  const Field = multiline ? 'textarea' : 'input';

  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)', width: '100%', ...style }}>
      {label && (
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 'var(--fw-medium)',
            fontSize: 'var(--fs-body)',
            lineHeight: 'var(--lh-normal)',
            color: 'var(--text-primary)',
          }}
        >
          {label}
        </span>
      )}
      <Field
        {...(multiline ? { rows } : { type })}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={fieldStyle}
        {...rest}
      />
    </label>
  );
}
