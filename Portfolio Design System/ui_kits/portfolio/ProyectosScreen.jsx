// Proyectos screen — recreates the source "Proyectos": a heading + intro,
// then a masonry-ish grid of project cards. Faithful quiet layout.
const DS_Work = window.PortfolioDesignSystem_ac093f;
const IMG_W = '../../assets/img/';

function ProyectosScreen({ onNavigate }) {
  const { Heading, Card } = DS_Work;
  const projects = [
    { image: IMG_W + 'project-2.jpg', title: 'ArtBook tipo Zine', caption: 'Editorial · ilustración', ratio: '4 / 5' },
    { image: IMG_W + 'project-3.jpg', title: 'Concept Art', caption: 'LAGS (2025) · FICG (2025)', ratio: '4 / 5' },
    { image: IMG_W + 'project-1.jpg', title: 'Diseño de personajes', caption: 'Proyecto colaborativo', ratio: '4 / 5' },
    { image: IMG_W + 'project-6.jpg', title: 'Galería Digital', caption: 'Exhibición · 2026', ratio: '4 / 5' },
    { image: IMG_W + 'project-4.jpg', title: 'Prototipo de videojuego', caption: 'Unity · game jam', ratio: '4 / 5' },
    { image: IMG_W + 'project-5.jpg', title: 'Dirección de arte', caption: 'Festival Japonés DICIS', ratio: '4 / 5' },
  ];

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 40px 96px' }}>
      <div style={{ maxWidth: 720, marginBottom: 48 }}>
        <Heading level="display" brand style={{ marginBottom: 20 }}>Proyectos</Heading>
        <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: 'var(--grey-500)' }}>
          Una selección de trabajo en arte digital, diseño de videojuegos y proyectos editoriales.
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
        {projects.map((p, i) => (
          <Card key={i} {...p} onClick={() => onNavigate('product')} />
        ))}
      </div>
    </div>
  );
}
window.ProyectosScreen = ProyectosScreen;
