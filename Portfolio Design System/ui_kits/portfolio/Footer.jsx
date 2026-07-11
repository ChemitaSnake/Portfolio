// Shared footer for the portfolio site.
// Recreates the source footer: name, social icon row, divider, link columns.
const DS_Footer = window.PortfolioDesignSystem_ac093f;

function Footer({ onNavigate }) {
  const { IconButton, FooterLinks } = DS_Footer;
  const social = ['magenta', 'teal', 'green', 'violet'];
  return (
    <footer style={{ borderTop: '1px solid var(--line-200)', background: 'var(--white)', padding: '56px 40px 64px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 40, flexWrap: 'wrap', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 320 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: 'var(--black)' }}>Maria Jose Miranda Delgado</span>
          <p style={{ margin: 0, color: 'var(--grey-500)', fontSize: 16, lineHeight: 1.5 }}>
            Desarrollo y diseño de videojuegos · artes digitales.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            {social.map((a, i) => (
              <IconButton key={i} src="../../assets/icons/facebook.svg" label="social" accent={a} />
            ))}
          </div>
        </div>
        <FooterLinks heading="Explora" links={[
          { label: 'Cónoceme' }, { label: 'Proyectos' }, { label: 'Educación' },
        ]} align="flex-start" />
        <FooterLinks heading="Contacto" links={[
          { label: 'Email' }, { label: 'LinkedIn' }, { label: 'ArtStation' },
        ]} align="flex-start" />
      </div>
      <div style={{ maxWidth: 1280, margin: '48px auto 0', paddingTop: 24, borderTop: '1px solid var(--line-200)', color: 'var(--grey-500)', fontSize: 13 }}>
        © 2026 · Portfolio recreation for design-system reference.
      </div>
    </footer>
  );
}
window.Footer = Footer;
