import React from 'react';

export interface InputProps {
  /** Field label shown above the control. */
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  /** Render a multi-line textarea. */
  multiline?: boolean;
  /** Textarea row count when multiline. Default 4. */
  rows?: number;
  type?: string;
  style?: React.CSSProperties;
}

/**
 * Labelled text field used in the contact form.
 * @startingPoint section="Core" subtitle="Labelled input & textarea" viewport="440x120"
 */
export function Input(props: InputProps): JSX.Element;
