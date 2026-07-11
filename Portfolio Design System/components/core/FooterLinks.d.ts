import React from 'react';

export interface FooterLinkItem {
  label: string;
  href?: string;
}

export interface FooterLinksProps {
  /** Optional column heading. */
  heading?: string;
  /** Links as strings or { label, href } objects. */
  links?: (string | FooterLinkItem)[];
  /** Column alignment. Default 'flex-end'. */
  align?: 'flex-start' | 'center' | 'flex-end';
  style?: React.CSSProperties;
}

/** A right-aligned footer link column (the "Items" group from the source footer). */
export function FooterLinks(props: FooterLinksProps): JSX.Element;
