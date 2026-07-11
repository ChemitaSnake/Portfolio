**FooterLinks** — a stacked column of footer links with an optional heading, right-aligned by default. Links ease to lava magenta on hover.

```jsx
<FooterLinks heading="Explora" links={["Cónoceme", "Proyectos", "Educación"]} />
<FooterLinks links={[{ label: 'Contacto', href: '#contact' }]} align="flex-start" />
```

Props: `heading`, `links` (strings or `{label, href}`), `align`.
