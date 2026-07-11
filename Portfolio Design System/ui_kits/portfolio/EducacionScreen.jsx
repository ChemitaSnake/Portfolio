// Educación screen — recreates the source "Educación" article layout:
// title + lead, full-bleed image, two-column paragraph blocks, image pair.
const DS_Edu = window.PortfolioDesignSystem_ac093f;
const IMG_E = '../../assets/img/';

function EducacionScreen() {
  const { Heading } = DS_Edu;
  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 40px 96px' }}>
      <div style={{ maxWidth: 760, marginBottom: 40 }}>
        <Heading level="display" brand style={{ marginBottom: 24 }}>¡Hola!</Heading>
        <p style={{ margin: 0, fontSize: 24, lineHeight: 1.5, color: 'var(--black)' }}>
          Me llamo María José y me encanta explorar el mundo. Creo que cada lugar en donde estés es un lugar de aprendizaje.
        </p>
      </div>

      <div style={{ height: 560, borderRadius: 8, background: `url(${IMG_E}project-1.jpg) center/cover no-repeat`, marginBottom: 64 }} />

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 40, marginBottom: 64 }}>
        <Heading level="h2">Mi carrera</Heading>
        <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: 'var(--black)', maxWidth: 720 }}>
          Mis años de carrera me permitieron conocerme mejor. Descubrí que me adapto con facilidad, que soy una persona tranquila y que aprendo rápido cuando me enfoco. Más que una etapa de estudio, fue un proceso de crecimiento personal que hoy define mi manera de trabajar.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 64 }}>
        <div style={{ height: 436, borderRadius: 8, background: `url(${IMG_E}project-5.jpg) center/cover no-repeat` }} />
        <div style={{ height: 436, borderRadius: 8, background: `url(${IMG_E}project-4.jpg) center/cover no-repeat` }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 40 }}>
        <Heading level="h2">Experiencias</Heading>
        <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: 'var(--black)', maxWidth: 720 }}>
          Tengo experiencia en oratoria y en la comunicación con audiencias internacionales. Sé captar la atención del público y me apasionan los temas sociales y humanísticos. Soy una persona paciente, asertiva y con gran facilidad para aprender, capaz de rendir bajo presión.
        </p>
      </div>
    </div>
  );
}
window.EducacionScreen = EducacionScreen;
