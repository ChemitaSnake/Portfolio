/* @ds-bundle: {"format":4,"namespace":"PortfolioDesignSystem_ac093f","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"FooterLinks","sourcePath":"components/core/FooterLinks.jsx"},{"name":"Heading","sourcePath":"components/core/Heading.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"NavLink","sourcePath":"components/core/NavLink.jsx"},{"name":"GlassPanel","sourcePath":"components/motif/GlassPanel.jsx"},{"name":"LavaLamp","sourcePath":"components/motif/LavaLamp.jsx"}],"sourceHashes":{"components/core/Button.jsx":"86d47ede224b","components/core/Card.jsx":"ea4e2bc76669","components/core/FooterLinks.jsx":"deb7ee131726","components/core/Heading.jsx":"5187eac046ec","components/core/IconButton.jsx":"cbcee35b8335","components/core/Input.jsx":"ca7d33b9096a","components/core/NavLink.jsx":"400e447014ea","components/motif/GlassPanel.jsx":"c64e1e32359c","components/motif/LavaLamp.jsx":"c38238db9082","ui_kits/portfolio/AboutScreen.jsx":"c1cf766ebe82","ui_kits/portfolio/EducacionScreen.jsx":"8758809c17f3","ui_kits/portfolio/Footer.jsx":"45e5d3112356","ui_kits/portfolio/LandingScreen.jsx":"953a48c0a854","ui_kits/portfolio/Nav.jsx":"a4bc052f4b6a","ui_kits/portfolio/ProductScreen.jsx":"6c160234dcdd","ui_kits/portfolio/ProyectosScreen.jsx":"19f36b4f6236"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.PortfolioDesignSystem_ac093f = window.PortfolioDesignSystem_ac093f || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the portfolio's primary action control.
 * Solid black primary / soft-grey secondary, 8px radius, subtle shadow.
 * A `glass` variant applies the crystal-clear motif for use over imagery.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  full = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: '14px 24px',
      fontSize: 'var(--fs-body)'
    },
    md: {
      padding: '16px 32px',
      fontSize: 'var(--fs-body-lg)'
    },
    lg: {
      padding: '20px 32px',
      fontSize: 'var(--fs-lead)'
    }
  };
  const variants = {
    primary: {
      background: 'var(--btn-primary-bg)',
      color: 'var(--btn-primary-text)',
      boxShadow: 'var(--shadow-sm)'
    },
    secondary: {
      background: 'var(--btn-secondary-bg)',
      color: 'var(--btn-secondary-text)',
      boxShadow: 'var(--shadow-sm)'
    },
    accent: {
      background: 'var(--lava-magenta)',
      color: 'var(--white)',
      boxShadow: '0 6px 18px rgba(245,2,114,0.35)'
    },
    glass: {
      background: 'var(--glass-fill-strong)',
      color: 'var(--white)',
      border: '1px solid var(--glass-border)',
      backdropFilter: 'blur(var(--glass-blur)) saturate(var(--glass-saturate))',
      WebkitBackdropFilter: 'blur(var(--glass-blur)) saturate(var(--glass-saturate))',
      boxShadow: 'var(--glass-shadow)'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: {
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
      ...style
    },
    onMouseDown: e => {
      e.currentTarget.style.transform = 'scale(0.97)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.filter = 'none';
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.filter = 'brightness(1.08)';
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — the portfolio's work/project card: a rounded image over a
 * title + muted caption, stacked with 24px gap (exact source spec).
 * `glass` overlays the caption on a crystal panel for lava backdrops.
 */
function Card({
  image,
  title = 'Project title',
  caption = '',
  ratio = '1 / 1',
  glass = false,
  onClick,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-s)',
      width: '100%',
      cursor: onClick ? 'pointer' : 'default',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: ratio,
      width: '100%',
      overflow: 'hidden',
      borderRadius: 'var(--radius)',
      background: image ? `url(${image}) center / cover no-repeat` : 'var(--surface-100)',
      transition: 'transform var(--dur) var(--ease-out)'
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'scale(1.015)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      padding: glass ? 'var(--space-16)' : 0,
      borderRadius: glass ? 'var(--radius-glass)' : 0,
      background: glass ? 'var(--glass-fill-strong)' : 'transparent',
      backdropFilter: glass ? 'blur(var(--glass-blur)) saturate(var(--glass-saturate))' : 'none',
      WebkitBackdropFilter: glass ? 'blur(var(--glass-blur)) saturate(var(--glass-saturate))' : 'none',
      border: glass ? '1px solid var(--glass-border)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--fw-medium)',
      fontSize: 'var(--fs-lead)',
      lineHeight: 'var(--lh-normal)',
      color: glass ? 'var(--white)' : 'var(--text-primary)'
    }
  }, title), caption && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body-lg)',
      lineHeight: 'var(--lh-normal)',
      color: glass ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)',
      whiteSpace: 'pre-line'
    }
  }, caption)));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/FooterLinks.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FooterLinks — a right-aligned column of footer link items (the
 * "Items" group from the source footer: a heading over stacked links,
 * 24px gap). Links ease to lava magenta on hover.
 */
function FooterLinks({
  heading,
  links = [],
  align = 'flex-end',
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-s)',
      alignItems: align,
      ...style
    }
  }, rest), heading && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--fw-semibold)',
      fontSize: 'var(--fs-body-lg)',
      lineHeight: 'var(--lh-normal)',
      color: 'var(--text-primary)'
    }
  }, heading), links.map((l, i) => {
    const label = typeof l === 'string' ? l : l.label;
    const href = typeof l === 'string' ? undefined : l.href;
    return /*#__PURE__*/React.createElement("a", {
      key: i,
      href: href,
      onMouseEnter: e => {
        e.currentTarget.style.color = 'var(--lava-magenta)';
      },
      onMouseLeave: e => {
        e.currentTarget.style.color = 'var(--grey-500)';
      },
      style: {
        fontFamily: 'var(--font-sans)',
        fontWeight: 'var(--fw-medium)',
        fontSize: 'var(--fs-body-lg)',
        lineHeight: 'var(--lh-normal)',
        color: 'var(--grey-500)',
        textDecoration: 'none',
        cursor: 'pointer',
        transition: 'color var(--dur) var(--ease-out)'
      }
    }, label);
  }));
}
Object.assign(__ds_scope, { FooterLinks });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/FooterLinks.jsx", error: String((e && e.message) || e) }); }

// components/core/Heading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SCALE = {
  display: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 'var(--fw-bold)',
    fontSize: 'var(--fs-display)',
    lineHeight: 'var(--lh-tight)',
    letterSpacing: 'var(--ls-display)'
  },
  h1: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 'var(--fw-semibold)',
    fontSize: 'var(--fs-h1)',
    lineHeight: 'var(--lh-tight)',
    letterSpacing: 'var(--ls-display)'
  },
  h2: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 'var(--fw-semibold)',
    fontSize: 'var(--fs-h2)',
    lineHeight: 'var(--lh-snug)'
  },
  h3: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 'var(--fw-semibold)',
    fontSize: 'var(--fs-h3)',
    lineHeight: 'var(--lh-normal)'
  },
  lead: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 'var(--fw-medium)',
    fontSize: 'var(--fs-lead)',
    lineHeight: 'var(--lh-normal)'
  }
};

/**
 * Heading — the portfolio's type scale in one component. Renders the
 * matching semantic tag (display→h1, h1→h1, h2→h2, …). Use `display`
 * with `brand` to switch to the Eternalo display face for hero titles.
 */
function Heading({
  level = 'h1',
  brand = false,
  muted = false,
  as,
  children,
  style = {},
  ...rest
}) {
  const tagMap = {
    display: 'h1',
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    lead: 'p'
  };
  const Tag = as || tagMap[level] || 'h2';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      margin: 0,
      color: muted ? 'var(--text-muted)' : 'var(--text-primary)',
      textWrap: 'balance',
      ...SCALE[level],
      ...(brand ? {
        fontFamily: 'var(--font-display)'
      } : null),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Heading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Heading.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — 40×40 rounded-4 icon target, as used for the social row
 * in the footer. Pass an SVG path via `src` (rendered as a recolorable
 * mask) or arbitrary `children`. Muted grey by default; on hover it
 * settles to full black, or to a lava tint when `accent` is set.
 */
function IconButton({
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
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    style: {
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
      ...style
    },
    onMouseEnter: e => {
      e.currentTarget.style.color = hoverColor;
      e.currentTarget.style.background = 'var(--surface-100)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.color = 'var(--grey-500)';
      e.currentTarget.style.background = 'transparent';
    }
  }, rest), src ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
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
      maskSize: 'contain'
    }
  }) : children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — labelled text field (exact source spec: 8px gap, 1px inset
 * #e0e0e0 border, 8px radius, 12/16 padding, subtle shadow). Supports
 * single line and multiline (textarea). Focus ring uses lava magenta.
 */
function Input({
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
    boxShadow: focused ? 'inset 0 0 0 1.5px var(--lava-magenta), 0 0 0 4px rgba(245,2,114,0.12)' : 'var(--shadow-input)',
    fontFamily: 'var(--font-sans)',
    fontWeight: 'var(--fw-medium)',
    fontSize: 'var(--fs-body)',
    lineHeight: 'var(--lh-normal)',
    color: 'var(--text-primary)',
    outline: 'none',
    resize: multiline ? 'vertical' : 'none',
    transition: 'box-shadow var(--dur) var(--ease-out)'
  };
  const Field = multiline ? 'textarea' : 'input';
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xs)',
      width: '100%',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--fw-medium)',
      fontSize: 'var(--fs-body)',
      lineHeight: 'var(--lh-normal)',
      color: 'var(--text-primary)'
    }
  }, label), /*#__PURE__*/React.createElement(Field, _extends({}, multiline ? {
    rows
  } : {
    type
  }, {
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: fieldStyle
  }, rest)));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/NavLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * NavLink — a header navigation item (Inter 20 / medium). Black by
 * default; on hover it eases to lava magenta with an underline grow.
 * `active` keeps it filled. Renders as <a> when `href` is given.
 */
function NavLink({
  children,
  href,
  active = false,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const on = hover || active;
  const Tag = href ? 'a' : 'span';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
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
      ...style
    }
  }, rest), children, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      left: 0,
      bottom: -4,
      height: 2,
      width: on ? '100%' : '0%',
      background: 'var(--lava-magenta)',
      transition: 'width var(--dur) var(--ease-out)'
    }
  }));
}
Object.assign(__ds_scope, { NavLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/NavLink.jsx", error: String((e && e.message) || e) }); }

// components/motif/GlassPanel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GlassPanel — the "crystal clear" motif: a frosted, translucent surface
 * with a bright top highlight, saturated backdrop blur, and a fine white
 * hairline. Designed to sit over imagery or the LavaLamp backdrop.
 */
function GlassPanel({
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
    clear: 'rgba(255,255,255,0.10)',
    frost: 'rgba(255,255,255,0.22)',
    magenta: 'rgba(245,2,114,0.18)',
    teal: 'rgba(49,193,175,0.18)',
    violet: 'rgba(30,2,86,0.28)'
  };
  const radii = {
    glass: 'var(--radius-glass)',
    md: 'var(--radius)',
    lg: 'var(--radius-lg)',
    pill: 'var(--radius-pill)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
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
      ...style
    }
  }, rest), highlight && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
      background: 'var(--glass-highlight)',
      pointerEvents: 'none',
      opacity: 0.9
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, children));
}
Object.assign(__ds_scope, { GlassPanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/motif/GlassPanel.jsx", error: String((e && e.message) || e) }); }

// components/motif/LavaLamp.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * LavaLamp — a trippy, slow-drifting lava-lamp backdrop built from the
 * brand palette (magenta / teal / green / violet / sand). Large blurred
 * metaballs morph and float behind content. Purely decorative; place it
 * as an absolutely-filled layer and lay content above with a glass panel.
 *
 * Respects prefers-reduced-motion (blobs hold still).
 */
function LavaLamp({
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
    top,
    left,
    width: size,
    height: size,
    borderRadius: '50%',
    background: `radial-gradient(circle at 35% 35%, ${color}, transparent 70%)`,
    opacity: 0.85 * intensity,
    filter: `blur(${blur}px)`,
    animation: `${anim} ${dur / speed}s ease-in-out infinite`,
    willChange: 'transform'
  });
  return /*#__PURE__*/React.createElement("div", _extends({
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      background: 'var(--lava-violet)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: '-20%',
      animation: `ds-lava-hue ${24 / speed}s linear infinite alternate`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ds-lava-blob",
    style: blob('var(--lava-magenta)', '46%', '4%', '8%', 'ds-lava-a', 18)
  }), /*#__PURE__*/React.createElement("div", {
    className: "ds-lava-blob",
    style: blob('var(--lava-teal)', '40%', '38%', '52%', 'ds-lava-b', 22)
  }), /*#__PURE__*/React.createElement("div", {
    className: "ds-lava-blob",
    style: blob('var(--lava-green)', '38%', '54%', '10%', 'ds-lava-c', 26)
  }), /*#__PURE__*/React.createElement("div", {
    className: "ds-lava-blob",
    style: blob('var(--lava-magenta)', '34%', '58%', '58%', 'ds-lava-b', 20)
  }), /*#__PURE__*/React.createElement("div", {
    className: "ds-lava-blob",
    style: blob('var(--lava-sand)', '30%', '10%', '60%', 'ds-lava-a', 28)
  })), grain && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0.06,
      mixBlendMode: 'overlay',
      backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"
    }
  }));
}
Object.assign(__ds_scope, { LavaLamp });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/motif/LavaLamp.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/AboutScreen.jsx
try { (() => {
// About screen — recreates the source "About": intro copy + portrait,
// then a contact form (heading + inputs + submit). Faithful, quiet layout.
const DS_About = window.PortfolioDesignSystem_ac093f;
const IMG_A = '../../assets/img/';
function AboutScreen() {
  const {
    Heading,
    Input,
    Button
  } = DS_About;
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '80px 40px 96px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 0.8fr',
      gap: 64,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    level: "display",
    brand: true
  }, "\xA1Hola!"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 20,
      lineHeight: 1.6,
      color: 'var(--black)',
      maxWidth: 560
    }
  }, "Mi pasi\xF3n se centra en el desarrollo y dise\xF1o de videojuegos, respaldada por experiencia en el \xE1rea."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 20,
      lineHeight: 1.6,
      color: 'var(--grey-500)',
      maxWidth: 560
    }
  }, "Me adapto f\xE1cilmente al trabajo multitarea y desempe\xF1o mis funciones de manera eficiente tanto de forma independiente como en entornos colaborativos. Poseo una mentalidad orientada a la exploraci\xF3n y a la b\xFAsqueda de soluciones creativas.")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 560,
      borderRadius: 8,
      background: `url(${IMG_A}portrait.png) center/cover no-repeat`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 80,
      maxWidth: 640
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    level: "h3",
    style: {
      marginBottom: 24
    }
  }, "Cont\xE1ctame"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '24px 32px'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "First name",
    placeholder: "Jane"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Last name",
    placeholder: "Smitherton"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Email address",
    placeholder: "email@janesfakedomain.net",
    type: "email"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Your message",
    placeholder: "Enter your question or message",
    multiline: true,
    rows: 4
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "md",
    full: true,
    onClick: () => setSent(true)
  }, sent ? '¡Enviado!' : 'Submit')))));
}
window.AboutScreen = AboutScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/AboutScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/EducacionScreen.jsx
try { (() => {
// Educación screen — recreates the source "Educación" article layout:
// title + lead, full-bleed image, two-column paragraph blocks, image pair.
const DS_Edu = window.PortfolioDesignSystem_ac093f;
const IMG_E = '../../assets/img/';
function EducacionScreen() {
  const {
    Heading
  } = DS_Edu;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '80px 40px 96px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    level: "display",
    brand: true,
    style: {
      marginBottom: 24
    }
  }, "\xA1Hola!"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 24,
      lineHeight: 1.5,
      color: 'var(--black)'
    }
  }, "Me llamo Mar\xEDa Jos\xE9 y me encanta explorar el mundo. Creo que cada lugar en donde est\xE9s es un lugar de aprendizaje.")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 560,
      borderRadius: 8,
      background: `url(${IMG_E}project-1.jpg) center/cover no-repeat`,
      marginBottom: 64
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '220px 1fr',
      gap: 40,
      marginBottom: 64
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    level: "h2"
  }, "Mi carrera"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 20,
      lineHeight: 1.6,
      color: 'var(--black)',
      maxWidth: 720
    }
  }, "Mis a\xF1os de carrera me permitieron conocerme mejor. Descubr\xED que me adapto con facilidad, que soy una persona tranquila y que aprendo r\xE1pido cuando me enfoco. M\xE1s que una etapa de estudio, fue un proceso de crecimiento personal que hoy define mi manera de trabajar.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 32,
      marginBottom: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 436,
      borderRadius: 8,
      background: `url(${IMG_E}project-5.jpg) center/cover no-repeat`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 436,
      borderRadius: 8,
      background: `url(${IMG_E}project-4.jpg) center/cover no-repeat`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '220px 1fr',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    level: "h2"
  }, "Experiencias"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 20,
      lineHeight: 1.6,
      color: 'var(--black)',
      maxWidth: 720
    }
  }, "Tengo experiencia en oratoria y en la comunicaci\xF3n con audiencias internacionales. S\xE9 captar la atenci\xF3n del p\xFAblico y me apasionan los temas sociales y human\xEDsticos. Soy una persona paciente, asertiva y con gran facilidad para aprender, capaz de rendir bajo presi\xF3n.")));
}
window.EducacionScreen = EducacionScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/EducacionScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Footer.jsx
try { (() => {
// Shared footer for the portfolio site.
// Recreates the source footer: name, social icon row, divider, link columns.
const DS_Footer = window.PortfolioDesignSystem_ac093f;
function Footer({
  onNavigate
}) {
  const {
    IconButton,
    FooterLinks
  } = DS_Footer;
  const social = ['magenta', 'teal', 'green', 'violet'];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--line-200)',
      background: 'var(--white)',
      padding: '56px 40px 64px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 40,
      flexWrap: 'wrap',
      maxWidth: 1280,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      maxWidth: 320
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 24,
      color: 'var(--black)'
    }
  }, "Maria Jose Miranda Delgado"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: 'var(--grey-500)',
      fontSize: 16,
      lineHeight: 1.5
    }
  }, "Desarrollo y dise\xF1o de videojuegos \xB7 artes digitales."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, social.map((a, i) => /*#__PURE__*/React.createElement(IconButton, {
    key: i,
    src: "../../assets/icons/facebook.svg",
    label: "social",
    accent: a
  })))), /*#__PURE__*/React.createElement(FooterLinks, {
    heading: "Explora",
    links: [{
      label: 'Cónoceme'
    }, {
      label: 'Proyectos'
    }, {
      label: 'Educación'
    }],
    align: "flex-start"
  }), /*#__PURE__*/React.createElement(FooterLinks, {
    heading: "Contacto",
    links: [{
      label: 'Email'
    }, {
      label: 'LinkedIn'
    }, {
      label: 'ArtStation'
    }],
    align: "flex-start"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '48px auto 0',
      paddingTop: 24,
      borderTop: '1px solid var(--line-200)',
      color: 'var(--grey-500)',
      fontSize: 13
    }
  }, "\xA9 2026 \xB7 Portfolio recreation for design-system reference."));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/LandingScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Landing screen — recreates the source "Landing page" hero + experience +
// education sections. The hero applies the additive lava-lamp + crystal-glass
// motif (per brief); the rest stays faithful to the quiet source layout.
const DS_Land = window.PortfolioDesignSystem_ac093f;
const IMG = '../../assets/img/';
function LandingScreen({
  onNavigate
}) {
  const {
    Heading,
    Button,
    Card,
    LavaLamp,
    GlassPanel
  } = DS_Land;
  const experience = [{
    image: IMG + 'project-4.jpg',
    title: 'Festivales Culturales',
    caption: 'CineClub DICIS (2024–2026)\nFestival Japonés DICIS'
  }, {
    image: IMG + 'project-5.jpg',
    title: 'Enseñanza',
    caption: 'Tutorías de Inglés (2024–2025)\nClases particulares (2026)'
  }, {
    image: IMG + 'project-3.jpg',
    title: 'Game Jams',
    caption: 'LAGS (2025)\nFICG (2025)'
  }];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(LavaLamp, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'grid',
      gridTemplateColumns: '1.1fr 0.9fr',
      gap: 40,
      alignItems: 'center',
      maxWidth: 1280,
      margin: '0 auto',
      padding: '96px 40px'
    }
  }, /*#__PURE__*/React.createElement(GlassPanel, {
    tint: "clear",
    padding: "40px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 72,
      lineHeight: 1,
      color: '#fff',
      letterSpacing: '-.02em'
    }
  }, "Portfolio 2026"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '20px 0 0',
      color: 'rgba(255,255,255,0.9)',
      fontSize: 22,
      lineHeight: 1.5,
      maxWidth: 460
    }
  }, "Maria Jose Miranda Delgado \u2014 desarrollo y dise\xF1o de videojuegos, respaldada por experiencia en el \xE1rea y una mentalidad orientada a la exploraci\xF3n."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    onClick: () => onNavigate('about')
  }, "Cont\xE1ctame"), /*#__PURE__*/React.createElement(Button, {
    variant: "glass",
    size: "lg",
    onClick: () => onNavigate('work')
  }, "Ver proyectos"))), /*#__PURE__*/React.createElement(GlassPanel, {
    tint: "frost",
    padding: "12px",
    radius: "lg",
    style: {
      justifySelf: 'end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 360,
      height: 460,
      borderRadius: 14,
      background: `url(${IMG}hero.png) center/cover no-repeat`
    }
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '80px 40px'
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    level: "h1"
  }, "Experiencia"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 32,
      marginTop: 40
    }
  }, experience.map((e, i) => /*#__PURE__*/React.createElement(Card, _extends({
    key: i
  }, e, {
    ratio: "4 / 3"
  }))))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '0 40px 96px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Heading, {
    level: "h1",
    style: {
      marginBottom: 40
    }
  }, "Educaci\xF3n"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 500,
      color: 'var(--black)',
      lineHeight: 1.5
    }
  }, "Licenciatura en Artes Digitales"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      color: 'var(--grey-500)',
      lineHeight: 1.5
    }
  }, "Divisi\xF3n de Ingenier\xEDas, Campus Irapuato-Salamanca-Guanajuato, M\xE9xico")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 500,
      color: 'var(--black)',
      lineHeight: 1.5
    }
  }, "Estudiante de intercambio (2026)"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      color: 'var(--grey-500)',
      lineHeight: 1.5
    }
  }, "Soka University \u2014 Hachioji, Jap\xF3n")))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 520,
      borderRadius: 8,
      background: `url(${IMG}project-7.jpg) center/cover no-repeat`
    }
  })));
}
window.LandingScreen = LandingScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/LandingScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Nav.jsx
try { (() => {
// Shared top navigation for the portfolio site.
// Recreates the source header: site name left, links + language button right.
const DS_Nav = window.PortfolioDesignSystem_ac093f;
function Nav({
  route,
  onNavigate
}) {
  const {
    NavLink,
    Button
  } = DS_Nav;
  const items = [{
    id: 'landing',
    label: 'Inicio'
  }, {
    id: 'about',
    label: 'Cónoceme'
  }, {
    id: 'work',
    label: 'Proyectos'
  }, {
    id: 'education',
    label: 'Educación'
  }];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      height: 88,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 40px',
      background: 'rgba(255,255,255,0.82)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => onNavigate('landing'),
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 24,
      letterSpacing: '-.01em',
      color: 'var(--black)',
      cursor: 'pointer'
    }
  }, "Maria Jose"), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 40,
      alignItems: 'center'
    }
  }, items.map(it => /*#__PURE__*/React.createElement(NavLink, {
    key: it.id,
    active: route === it.id,
    onClick: () => onNavigate(it.id)
  }, it.label)), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm"
  }, "Idioma")));
}
window.Nav = Nav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/ProductScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Product detail screen — recreates the source "Product detail page":
// large image + copy/price/CTA, then a related-products card grid.
const DS_Prod = window.PortfolioDesignSystem_ac093f;
const IMG_P = '../../assets/img/';
function ProductScreen({
  onNavigate
}) {
  const {
    Heading,
    Button,
    Card
  } = DS_Prod;
  const related = [{
    image: IMG_P + 'project-4.jpg',
    title: 'Concept Art',
    caption: 'Description of second product'
  }, {
    image: IMG_P + 'project-6.jpg',
    title: 'Character Sheet',
    caption: 'Description of third product'
  }, {
    image: IMG_P + 'project-3.jpg',
    title: 'Environment Study',
    caption: 'Description of fourth product'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '56px 40px 96px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate('work'),
    style: {
      border: 'none',
      background: 'none',
      color: 'var(--grey-500)',
      cursor: 'pointer',
      fontSize: 16,
      fontFamily: 'var(--font-sans)',
      marginBottom: 24
    }
  }, "\u2190 Proyectos"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.1fr 0.9fr',
      gap: 48,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '1 / 1',
      borderRadius: 12,
      background: `url(${IMG_P}project-2.jpg) center/cover no-repeat`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      justifyContent: 'center',
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    level: "h2"
  }, "ArtBook tipo Zine"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 500,
      color: 'var(--grey-500)'
    }
  }, "Editorial \xB7 ilustraci\xF3n"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      fontWeight: 600,
      color: 'var(--black)'
    }
  }, "$10.99"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 20,
      lineHeight: 1.6,
      color: 'var(--grey-500)'
    }
  }, "Body text for describing what this project is and why it is simply a must-have piece in the collection."), /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "md",
    full: true
  }, "Add to cart"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      color: 'var(--grey-500)'
    }
  }, "Text box for additional details or fine print"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 96
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    level: "h3",
    style: {
      marginBottom: 32
    }
  }, "Related products"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 32
    }
  }, related.map((r, i) => /*#__PURE__*/React.createElement(Card, _extends({
    key: i
  }, r, {
    ratio: "4 / 3"
  }))))));
}
window.ProductScreen = ProductScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/ProductScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/ProyectosScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Proyectos screen — recreates the source "Proyectos": a heading + intro,
// then a masonry-ish grid of project cards. Faithful quiet layout.
const DS_Work = window.PortfolioDesignSystem_ac093f;
const IMG_W = '../../assets/img/';
function ProyectosScreen({
  onNavigate
}) {
  const {
    Heading,
    Card
  } = DS_Work;
  const projects = [{
    image: IMG_W + 'project-2.jpg',
    title: 'ArtBook tipo Zine',
    caption: 'Editorial · ilustración',
    ratio: '4 / 5'
  }, {
    image: IMG_W + 'project-3.jpg',
    title: 'Concept Art',
    caption: 'LAGS (2025) · FICG (2025)',
    ratio: '4 / 5'
  }, {
    image: IMG_W + 'project-1.jpg',
    title: 'Diseño de personajes',
    caption: 'Proyecto colaborativo',
    ratio: '4 / 5'
  }, {
    image: IMG_W + 'project-6.jpg',
    title: 'Galería Digital',
    caption: 'Exhibición · 2026',
    ratio: '4 / 5'
  }, {
    image: IMG_W + 'project-4.jpg',
    title: 'Prototipo de videojuego',
    caption: 'Unity · game jam',
    ratio: '4 / 5'
  }, {
    image: IMG_W + 'project-5.jpg',
    title: 'Dirección de arte',
    caption: 'Festival Japonés DICIS',
    ratio: '4 / 5'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: '0 auto',
      padding: '80px 40px 96px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 720,
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    level: "display",
    brand: true,
    style: {
      marginBottom: 20
    }
  }, "Proyectos"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 20,
      lineHeight: 1.6,
      color: 'var(--grey-500)'
    }
  }, "Una selecci\xF3n de trabajo en arte digital, dise\xF1o de videojuegos y proyectos editoriales.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 32
    }
  }, projects.map((p, i) => /*#__PURE__*/React.createElement(Card, _extends({
    key: i
  }, p, {
    onClick: () => onNavigate('product')
  })))));
}
window.ProyectosScreen = ProyectosScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/ProyectosScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.FooterLinks = __ds_scope.FooterLinks;

__ds_ns.Heading = __ds_scope.Heading;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.NavLink = __ds_scope.NavLink;

__ds_ns.GlassPanel = __ds_scope.GlassPanel;

__ds_ns.LavaLamp = __ds_scope.LavaLamp;

})();
