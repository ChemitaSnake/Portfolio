// About screen — recreates the source "About": intro copy + portrait,
// then a contact form (heading + inputs + submit). Faithful, quiet layout.
const DS_About = window.PortfolioDesignSystem_ac093f;
const IMG_A = '../../assets/img/';

function AboutScreen() {
  const { Heading, Input, Button } = DS_About;
  const [sent, setSent] = React.useState(false);

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 40px 96px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.8fr', gap: 64, alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <Heading level="display" brand>¡Hola!</Heading>
          <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: 'var(--black)', maxWidth: 560 }}>
            Mi pasión se centra en el desarrollo y diseño de videojuegos, respaldada por experiencia en el área.
          </p>
          <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: 'var(--grey-500)', maxWidth: 560 }}>
            Me adapto fácilmente al trabajo multitarea y desempeño mis funciones de manera eficiente tanto de forma independiente como en entornos colaborativos. Poseo una mentalidad orientada a la exploración y a la búsqueda de soluciones creativas.
          </p>
        </div>
        <div style={{ height: 560, borderRadius: 8, background: `url(${IMG_A}portrait.png) center/cover no-repeat` }} />
      </div>

      {/* Contact form */}
      <div style={{ marginTop: 80, maxWidth: 640 }}>
        <Heading level="h3" style={{ marginBottom: 24 }}>Contáctame</Heading>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px 32px' }}>
          <Input label="First name" placeholder="Jane" />
          <Input label="Last name" placeholder="Smitherton" />
          <div style={{ gridColumn: '1 / -1' }}>
            <Input label="Email address" placeholder="email@janesfakedomain.net" type="email" />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <Input label="Your message" placeholder="Enter your question or message" multiline rows={4} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <Button variant="primary" size="md" full onClick={() => setSent(true)}>
              {sent ? '¡Enviado!' : 'Submit'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
window.AboutScreen = AboutScreen;
