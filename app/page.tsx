const phone = "351937069424";
const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent("Olá, Gustavo! Gostava de marcar um corte. Que horários tens disponíveis?")}`;
const maps = "https://www.google.com/maps/search/?api=1&query=Praceta+Glad%C3%ADolos+6%2C+2845-486+Amora";
const services = [
  { name: "Tesoura + Máquina", description: "Corte completo com lavagem e finalização.", price: "14 €", group: "Corte" },
  { name: "Degradé", description: "Degradé preciso, com lavagem e finalização.", price: "16 €", group: "Corte" },
  { name: "Barboterapia", description: "Toalha quente e tratamento de sobrancelhas incluídos.", price: "10 €", group: "Barba" },
  { name: "Pintura / Pigmentação", description: "Para cabelo ou barba. Ajuda a disfarçar falhas e dar densidade.", price: "10 €", group: "Acabamento" },
];
function Arrow() { return <span aria-hidden="true">↗</span>; }
function LogoPlaceholder() { return <span className="logo-placeholder" aria-label="Espaço reservado para o logótipo da barbearia"><span>LOGÓTIPO</span></span>; }
export default function Home() {
  return <main>
    <header className="site-header">
      <a className="wordmark" href="#inicio" aria-label="Cortes Belverde, início"><LogoPlaceholder /></a>
      <nav className="desktop-nav" aria-label="Navegação principal"><a href="#servicos">Serviços</a><a href="#barbearia">A barbearia</a><a href="#visita">Localização</a></nav>
      <a className="header-booking" href={whatsapp} target="_blank" rel="noreferrer">Marcar horário <Arrow /></a>
    </header>
    <section className="hero" id="inicio">
      <div className="hero-main">
        <p className="location-label"><span className="status-dot" /> BARBEARIA NA AMORA <span>·</span> DESDE 2005</p>
        <h1>Um bom corte<br/>nota-se.</h1>
        <p className="hero-description">Cortes cuidados, barba tratada e tempo para fazer as coisas como deve ser. O Gustavo espera por ti na Cortes Belverde.</p>
        <div className="hero-actions"><a className="button-primary" href={whatsapp} target="_blank" rel="noreferrer">Marcar pelo WhatsApp <Arrow /></a><a className="text-action" href="#servicos">Ver serviços e preços <span aria-hidden="true">↓</span></a></div>
      </div>
      <aside className="hero-aside" aria-label="Informações da barbearia">
        <div className="aside-top"><span>AMORA, PORTUGAL</span><span>DESDE 2005</span></div>
        <div className="aside-monogram" aria-hidden="true">CB<span>.</span></div>
        <div className="aside-bottom"><p>O corte certo.<br/>A barba afiada.</p><span>GUSTAVO · BARBEIRO</span></div>
      </aside>
    </section>
    <div className="trust-strip"><div><strong>Desde 2005</strong><span>Ao serviço da Amora</span></div><div><strong>5,0 <span className="stars">★★★★★</span></strong><span>19 avaliações no Google</span></div><div><strong>09h–19h</strong><span>De segunda a sábado</span></div></div>
    <section className="services section-shell" id="servicos">
      <div className="section-heading"><div><p className="eyebrow">01 / SERVIÇOS</p><h2>Sem surpresas.<br/><span>Preços claros.</span></h2></div><p>Escolhe o que precisas. Se tiveres dúvidas sobre um serviço, fala diretamente com o Gustavo.</p></div>
      <div className="service-table">{services.map((service) => <article className="service-row" key={service.name}><span className="service-group">{service.group}</span><div className="service-details"><h3>{service.name}</h3><p>{service.description}</p></div><strong className="service-price">{service.price}</strong></article>)}</div>
      <p className="service-footnote">Não sabes qual escolher? <a href={whatsapp} target="_blank" rel="noreferrer">Pergunta ao Gustavo <Arrow /></a></p>
    </section>
    <section className="about" id="barbearia"><div className="about-inner"><p className="eyebrow">02 / A BARBEARIA</p><div className="about-content"><h2>O trabalho<br/>fala por si.</h2><div className="about-copy"><p className="about-lead">Uma barbearia de bairro, como deve ser.</p><p>Desde 2005 que o Gustavo recebe clientes na Amora. Com experiência, atenção ao detalhe e conversa sem pressa, cada visita é tratada com o cuidado que merece.</p><p>Entra, senta-te e combina o corte. O resto fica por nossa conta.</p><span className="about-signature">Gustavo <small>— barbeiro</small></span></div></div></div></section>
    <section className="visit section-shell" id="visita">
      <div className="section-heading"><div><p className="eyebrow">03 / VISITA</p><h2>Estamos<br/><span>por aqui.</span></h2></div><p>Marca antes de passar para garantires que o Gustavo está disponível para ti.</p></div>
      <div className="visit-grid">
        <div className="visit-card address-card"><span className="card-kicker">MORADA</span><h3>Praceta<br/>Gladíolos, 6</h3><p>2845-486 Amora, Portugal</p><a href={maps} target="_blank" rel="noreferrer">Como chegar <Arrow /></a></div>
        <div className="visit-card hours-card"><span className="card-kicker">HORÁRIO</span><div className="hours-line"><span>Segunda a sábado</span><strong>09:00 — 19:00</strong></div><div className="hours-line"><span>Domingo</span><strong>Encerrado</strong></div><p>Para marcações, contacta-nos por WhatsApp.</p></div>
        <div className="visit-card contact-card"><span className="card-kicker">MARCAÇÃO</span><h3>Falamos<br/>por WhatsApp?</h3><a href={whatsapp} target="_blank" rel="noreferrer">+351 937 069 424 <Arrow /></a></div>
      </div>
    </section>
    <section className="closing"><div className="closing-inner"><p className="eyebrow">CORTES BELVERDE · AMORA</p><h2>Até já.</h2><a className="button-light" href={whatsapp} target="_blank" rel="noreferrer">Marcar o meu corte <Arrow /></a></div></section>
    <footer className="site-footer"><a className="wordmark footer-brand" href="#inicio" aria-label="Cortes Belverde, início"><LogoPlaceholder /></a><p>O corte certo. A barba afiada.</p><a href="https://www.instagram.com/cortesbelverde/" target="_blank" rel="noreferrer">Instagram <Arrow /></a><span>© {new Date().getFullYear()} Cortes Belverde</span></footer>
    <a className="mobile-booking" href={whatsapp} target="_blank" rel="noreferrer">Marcar pelo WhatsApp <Arrow /></a>
  </main>;
}