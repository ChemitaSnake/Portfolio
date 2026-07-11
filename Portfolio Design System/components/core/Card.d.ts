import React from 'react';

export interface CardProps {
  /** Image URL for the cover. Falls back to a subtle grey placeholder. */
  image?: string;
  /** Bold title line. */
  title?: string;
  /** Muted caption (supports \n line breaks). */
  caption?: string;
  /** CSS aspect-ratio for the cover. Default '1 / 1'. */
  ratio?: string;
  /** Render the caption block on a crystal-glass panel (for lava backdrops). */
  glass?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

/**
 * Portfolio work/project card: cover image + title + muted caption.
 * @startingPoint section="Core" subtitle="Project card — image, title, caption" viewport="440x560"
 */
export function Card(props: CardProps): JSX.Element;
