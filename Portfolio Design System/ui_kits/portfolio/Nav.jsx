// Shared top navigation for the portfolio site.
// Recreates the source header: site name left, links + language button right.
const DS_Nav = window.PortfolioDesignSystem_ac093f;

function Nav({ route, onNavigate }) {
  const { NavLink, Button } = DS_Nav;
  const items = [
    { id: 'landing', label: 'Inicio' },
    { id: 'about', label: 'Cónoceme' },
    { id: 'work', label: 'Proyectos' },
    { id: 'education', label: 'Educación' },
  ];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 20,
      height: 88, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 40px', background: 'rgba(255,255,255,0.82)',
      backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--line-200)',
    }}>
      <span
        onClick={() => onNavigate('landing')}
        style={{ fontFamily: 'var(--font-display)', fontSize: 24, letterSpacing: '-.01em', color: 'var(--black)', cursor: 'pointer' }}
      >
        Maria Jose
      </span>
      <nav style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
        {items.map((it) => (
          <NavLink key={it.id} active={route === it.id} onClick={() => onNavigate(it.id)}>
            {it.label}
          </NavLink>
        ))}
        <Button variant="primary" size="sm">Idioma</Button>
      </nav>
    </header>
  );
}
window.Nav = Nav;
