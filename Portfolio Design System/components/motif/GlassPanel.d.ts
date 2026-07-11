import React from 'react';

export interface GlassPanelProps {
  children?: React.ReactNode;
  /** Fill tint. Default 'clear'. */
  tint?: 'clear' | 'frost' | 'magenta' | 'teal' | 'violet' | string;
  /** Corner radius token. Default 'glass'. */
  radius?: 'glass' | 'md' | 'lg' | 'pill' | string;
  /** Backdrop blur px. Default 18. */
  blur?: number;
  /** CSS padding. Default 32px. */
  padding?: string;
  /** Show the diagonal top highlight. Default true. */
  highlight?: boolean;
  style?: React.CSSProperties;
}

/**
 * Crystal-clear frosted glass surface for use over imagery / the LavaLamp.
 * @startingPoint section="Motif" subtitle="Crystal-clear glass surface" viewport="700x260"
 */
export function GlassPanel(props: GlassPanelProps): JSX.Element;
