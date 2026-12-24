import Image from "next/image";
import ScrollMotion from "@/components/scroll-motion";
import BookingSimulation from "@/components/booking-simulation";

const phone = "351937069424";
const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent("Olá, Gustavo! Gostava de marcar um corte. Que horários tens disponíveis?")}`;
const maps = "https://www.google.com/maps/search/?api=1&query=Praceta+Glad%C3%ADolos+6%2C+2845-486+Amora";
const services = [
  { name: "Tesoura + Máquina", description: "Corte completo com lavagem e finalização.", price: "14 €", group: "Corte" },
  { name: "Degradé", description: "Degradé preciso, com lavagem e finalização.", price: "16 €", group: "Corte" },
  { name: "Barboterapia", description: "Toalha quente e tratamento de sobrancelhas incluídos.", price: "10 €", group: "Barba" },
  { name: "Pintura / Pigmentação", description: "Para cabelo ou barba. Ajuda a disfarçar falhas e dar densidade.", price: "10 €", group: "Acabamento" },
];
function BrandLogo() { return <Image src="/logo.png" alt="Cortes Belverde" width={312} height={96} priority className="brand-logo" />; }
export default function Home() {
  return <main>
    <ScrollMotion />
    <header className="site-header" data-reveal="down">
      <a className="wordmark" href="#inicio" aria-label="Cortes Belverde, início"><BrandLogo /></a>
      <nav className="desktop-nav" aria-label="Navegação principal"><a href="#servicos">Serviços</a><a href="#barbearia">A barbearia</a><a href="#visita">Localização</a></nav>
      <a className="header-booking" href={whatsapp} data-booking-trigger>Marcar horário</a>
    </header>
    <section className="hero" id="inicio">
      <div className="hero-main" data-reveal="up">
        <p className="location-label"><span className="status-dot" /> BARBEARIA NA AMORA</p>
        <h1>Cortes<br/>Belverde.</h1>
        <p className="hero-description">Cortes de cabelo e barba na Amora. Marca o teu horário pelo WhatsApp.</p>
        <div className="hero-actions"><a className="button-primary" href={whatsapp} data-booking-trigger>Marcar pelo WhatsApp</a><a className="text-action" href="#servicos">Ver serviços e preços</a></div>
      </div>
      <aside className="hero-aside" data-reveal="up" aria-label="Informações da barbearia">
        <div className="aside-top"><span>AMORA, PORTUGAL</span></div>
        <div className="aside-monogram" aria-hidden="true">CB<span>.</span></div>
        <div className="aside-bottom"><p>Cabelo e barba</p><span>GUSTAVO · BARBEIRO</span></div>
      </aside>
    </section>
    <div className="trust-strip" data-reveal="up"><div><strong>09h–19h</strong><span>De segunda a sábado</span></div><div><strong>Amora</strong><span>Praceta Gladíolos, 6</span></div></div>
    <section className="services section-shell" id="servicos">
      <div className="section-heading" data-reveal="up"><div><p className="eyebrow">01 / SERVIÇOS</p><h2>Serviços<br/><span>e preços.</span></h2></div><p>Escolhe o que precisas. Se tiveres dúvidas sobre um serviço, fala diretamente com o Gustavo.</p></div>
      <div className="service-table">{services.map((service) => <article className="service-row" data-reveal="up" key={service.name}><span className="service-group">{service.group}</span><div className="service-details"><h3>{service.name}</h3><p>{service.description}</p></div><strong className="service-price">{service.price}</strong></article>)}</div>
      <p className="service-footnote">Não sabes qual escolher? <a href={whatsapp} target="_blank" rel="noreferrer">Pergunta ao Gustavo</a></p>
    </section>
    <section className="about" id="barbearia"><div className="about-inner" data-reveal="up"><p className="eyebrow">02 / A BARBEARIA</p><div className="about-content"><h2>A barbearia.</h2><div className="about-copy"><p className="about-lead">Cortes Belverde</p><p>O Gustavo recebe-te na barbearia, na Amora, para cortes de cabelo e cuidados de barba.</p><span className="about-signature">Gustavo <small>— barbeiro</small></span></div></div></div></section>
    <section className="visit section-shell" id="visita">
      <div className="section-heading" data-reveal="up"><div><p className="eyebrow">03 / VISITA</p><h2>Localização<br/><span>e horário.</span></h2></div><p>Marca antes de passar para garantires que o Gustavo está disponível para ti.</p></div>
      <div className="visit-grid">
        <div className="visit-card address-card" data-reveal="up"><span className="card-kicker">MORADA</span><h3>Praceta<br/>Gladíolos, 6</h3><p>2845-486 Amora, Portugal</p><a href={maps} target="_blank" rel="noreferrer">Como chegar</a></div>
        <div className="visit-card hours-card" data-reveal="up"><span className="card-kicker">HORÁRIO</span><div className="hours-line"><span>Segunda a sábado</span><strong>09:00 — 19:00</strong></div><div className="hours-line"><span>Domingo</span><strong>Encerrado</strong></div><p>Para marcações, contacta-nos por WhatsApp.</p></div>
        <div className="visit-card contact-card" data-reveal="up"><span className="card-kicker">MARCAÇÃO</span><h3>Falamos<br/>por WhatsApp?</h3><a href={whatsapp} target="_blank" rel="noreferrer">+351 937 069 424</a></div>
      </div>
    </section>
    <section className="closing"><div className="closing-inner" data-reveal="up"><h2>Marca o teu corte.</h2><a className="button-light" href={whatsapp} data-booking-trigger>Marcar o meu corte</a></div></section>
    <footer className="site-footer">
      <div className="footer-main" data-reveal="up">
        <div className="footer-identity">
          <a className="footer-wordmark" href="#inicio" aria-label="Cortes Belverde, início"><span>CORTES</span><strong>BELVERDE<span>.</span></strong></a>
          <p>O teu lugar para cuidar do cabelo e da barba.</p>
          <span className="footer-location"><i /> AMORA, PORTUGAL</span>
        </div>
        <div className="footer-column">
          <span className="footer-label">EXPLORAR</span>
          <a href="#servicos">Serviços e preços</a>
          <a href="#barbearia">A barbearia</a>
          <a href="#visita">Localização e horário</a>
        </div>
        <div className="footer-column">
          <span className="footer-label">ENCONTRA-NOS</span>
          <a href={maps} target="_blank" rel="noreferrer">Praceta Gladíolos, 6<br/>2845-486 Amora</a>
          <a href="https://www.instagram.com/cortesbelverde/" target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <div className="footer-column footer-contact">
          <span className="footer-label">MARCAÇÃO</span>
          <a className="footer-phone" href={whatsapp}>+351 937 069 424</a>
          <span>Segunda a sábado<br/>09:00 — 19:00</span>
          <a className="footer-whatsapp" href={whatsapp} target="_blank" rel="noreferrer">Falar pelo WhatsApp</a>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Cortes Belverde</span><a href="#inicio">Voltar ao início</a><span>AMORA · PORTUGAL</span></div>
    </footer>
    <a className="mobile-booking" href={whatsapp} data-booking-trigger>Marcar pelo WhatsApp</a>
    <BookingSimulation />
  </main>;
}