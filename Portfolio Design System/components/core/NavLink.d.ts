import React from 'react';

export interface NavLinkProps {
  children?: React.ReactNode;
  href?: string;
  /** Keep the link in its highlighted state. */
  active?: boolean;
  style?: React.CSSProperties;
}

/** Header navigation item (Inter 20 / medium) with a lava-magenta hover underline. */
export function NavLink(props: NavLinkProps): JSX.Element;
