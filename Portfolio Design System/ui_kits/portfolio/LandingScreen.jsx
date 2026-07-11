// Landing screen — recreates the source "Landing page" hero + experience +
// education sections. The hero applies the additive lava-lamp + crystal-glass
// motif (per brief); the rest stays faithful to the quiet source layout.
const DS_Land = window.PortfolioDesignSystem_ac093f;
const IMG = '../../assets/img/';

function LandingScreen({ onNavigate }) {
  const { Heading, Button, Card, LavaLamp, GlassPanel } = DS_Land;

  const experience = [
    { image: IMG + 'project-4.jpg', title: 'Festivales Culturales', caption: 'CineClub DICIS (2024–2026)\nFestival Japonés DICIS' },
    { image: IMG + 'project-5.jpg', title: 'Enseñanza', caption: 'Tutorías de Inglés (2024–2025)\nClases particulares (2026)' },
    { image: IMG + 'project-3.jpg', title: 'Game Jams', caption: 'LAGS (2025)\nFICG (2025)' },
  ];

  return (
    <div>
      {/* HERO — lava + glass */}
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <LavaLamp />
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 40, alignItems: 'center',
          maxWidth: 1280, margin: '0 auto', padding: '96px 40px' }}>
          <GlassPanel tint="clear" padding="40px">
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 72, lineHeight: 1, color: '#fff', letterSpacing: '-.02em' }}>Portfolio 2026</div>
            <p style={{ margin: '20px 0 0', color: 'rgba(255,255,255,0.9)', fontSize: 22, lineHeight: 1.5, maxWidth: 460 }}>
              Maria Jose Miranda Delgado — desarrollo y diseño de videojuegos, respaldada por experiencia en el área y una mentalidad orientada a la exploración.
            </p>
            <div style={{ display: 'flex', gap: 14, marginTop: 32 }}>
              <Button variant="accent" size="lg" onClick={() => onNavigate('about')}>Contáctame</Button>
              <Button variant="glass" size="lg" onClick={() => onNavigate('work')}>Ver proyectos</Button>
            </div>
          </GlassPanel>
          <GlassPanel tint="frost" padding="12px" radius="lg" style={{ justifySelf: 'end' }}>
            <div style={{ width: 360, height: 460, borderRadius: 14, background: `url(${IMG}hero.png) center/cover no-repeat` }} />
          </GlassPanel>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 40px' }}>
        <Heading level="h1">Experiencia</Heading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, marginTop: 40 }}>
          {experience.map((e, i) => <Card key={i} {...e} ratio="4 / 3" />)}
        </div>
      </section>

      {/* EDUCATION */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px 96px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
        <div>
          <Heading level="h1" style={{ marginBottom: 40 }}>Educación</Heading>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 500, color: 'var(--black)', lineHeight: 1.5 }}>Licenciatura en Artes Digitales</div>
              <div style={{ fontSize: 24, color: 'var(--grey-500)', lineHeight: 1.5 }}>División de Ingenierías, Campus Irapuato-Salamanca-Guanajuato, México</div>
            </div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 500, color: 'var(--black)', lineHeight: 1.5 }}>Estudiante de intercambio (2026)</div>
              <div style={{ fontSize: 24, color: 'var(--grey-500)', lineHeight: 1.5 }}>Soka University — Hachioji, Japón</div>
            </div>
          </div>
        </div>
        <div style={{ height: 520, borderRadius: 8, background: `url(${IMG}project-7.jpg) center/cover no-repeat` }} />
      </section>
    </div>
  );
}
window.LandingScreen = LandingScreen;
