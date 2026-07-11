import React from 'react';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** URL of an SVG glyph, rendered as a recolorable mask. */
  src?: string;
  /** Accessible label. */
  label?: string;
  /** Lava tint applied on hover: 'magenta' | 'teal' | 'green' | 'violet' | 'sand'. */
  accent?: 'magenta' | 'teal' | 'green' | 'violet' | 'sand' | null;
  /** Square size in px. Default 40. */
  size?: number;
  children?: React.ReactNode;
}

/** 40×40 icon target used for the social/footer icon row. */
export function IconButton(props: IconButtonProps): JSX.Element;
