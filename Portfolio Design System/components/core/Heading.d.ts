import React from 'react';

export interface HeadingProps {
  /** Type-scale step. Default 'h1'. */
  level?: 'display' | 'h1' | 'h2' | 'h3' | 'lead';
  /** Use the Eternalo display face (hero titles only). */
  brand?: boolean;
  /** Muted grey colour. */
  muted?: boolean;
  /** Override the rendered element. */
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * The portfolio type scale in one component (display / h1 / h2 / h3 / lead).
 * @startingPoint section="Core" subtitle="Type scale — display to lead" viewport="700x260"
 */
export function Heading(props: HeadingProps): JSX.Element;
