// Product detail screen — recreates the source "Product detail page":
// large image + copy/price/CTA, then a related-products card grid.
const DS_Prod = window.PortfolioDesignSystem_ac093f;
const IMG_P = '../../assets/img/';

function ProductScreen({ onNavigate }) {
  const { Heading, Button, Card } = DS_Prod;
  const related = [
    { image: IMG_P + 'project-4.jpg', title: 'Concept Art', caption: 'Description of second product' },
    { image: IMG_P + 'project-6.jpg', title: 'Character Sheet', caption: 'Description of third product' },
    { image: IMG_P + 'project-3.jpg', title: 'Environment Study', caption: 'Description of fourth product' },
  ];

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '56px 40px 96px' }}>
      <button onClick={() => onNavigate('work')} style={{ border: 'none', background: 'none', color: 'var(--grey-500)', cursor: 'pointer', fontSize: 16, fontFamily: 'var(--font-sans)', marginBottom: 24 }}>
        ← Proyectos
      </button>
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 48, alignItems: 'start' }}>
        <div style={{ aspectRatio: '1 / 1', borderRadius: 12, background: `url(${IMG_P}project-2.jpg) center/cover no-repeat` }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, justifyContent: 'center', paddingTop: 8 }}>
          <Heading level="h2">ArtBook tipo Zine</Heading>
          <div style={{ fontSize: 24, fontWeight: 500, color: 'var(--grey-500)' }}>Editorial · ilustración</div>
          <div style={{ fontSize: 40, fontWeight: 600, color: 'var(--black)' }}>$10.99</div>
          <p style={{ margin: 0, fontSize: 20, lineHeight: 1.6, color: 'var(--grey-500)' }}>
            Body text for describing what this project is and why it is simply a must-have piece in the collection.
          </p>
          <Button variant="accent" size="md" full>Add to cart</Button>
          <span style={{ fontSize: 16, color: 'var(--grey-500)' }}>Text box for additional details or fine print</span>
        </div>
      </div>

      <div style={{ marginTop: 96 }}>
        <Heading level="h3" style={{ marginBottom: 32 }}>Related products</Heading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
          {related.map((r, i) => <Card key={i} {...r} ratio="4 / 3" />)}
        </div>
      </div>
    </div>
  );
}
window.ProductScreen = ProductScreen;
