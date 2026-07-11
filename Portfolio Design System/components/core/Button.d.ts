import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Default 'primary'. */
  variant?: 'primary' | 'secondary' | 'accent' | 'glass';
  /** Padding scale. Default 'md'. */
  size?: 'sm' | 'md' | 'lg';
  /** Stretch to fill the container width. */
  full?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
}

/**
 * Primary action control for the portfolio.
 * @startingPoint section="Core" subtitle="Primary / secondary / accent / glass button" viewport="700x180"
 */
export function Button(props: ButtonProps): JSX.Element;
