import React from 'react';

export interface LavaLampProps {
  /** Blob opacity multiplier (0–1+). Default 1. */
  intensity?: number;
  /** Blob blur radius in px. Default 60. */
  blur?: number;
  /** Animation speed multiplier. Default 1. */
  speed?: number;
  /** Overlay a fine film-grain layer. Default true. */
  grain?: boolean;
  style?: React.CSSProperties;
}

/**
 * Trippy lava-lamp backdrop built from the brand palette. Decorative,
 * absolutely-filled layer — place content above it (usually on a GlassPanel).
 * @startingPoint section="Motif" subtitle="Animated lava-lamp backdrop" viewport="700x340"
 */
export function LavaLamp(props: LavaLampProps): JSX.Element;
