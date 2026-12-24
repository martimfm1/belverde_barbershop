const phone = "351937069424";
const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent("Olá, Gustavo! Gostava de marcar um corte. Que horários tens disponíveis?")}`;

const services = [
  { name: "Tesoura + Máquina", detail: "Com lavagem e styling", price: "14€", featured: true },
  { name: "Corte clássico", detail: "O essencial, feito como deve ser", price: "[PREÇO]" },
  { name: "Degradé", detail: "Transições limpas e precisas", price: "[PREÇO]" },
  { name: "Barboterapia", detail: "Ritual tradicional de cuidado", price: "[PREÇO]" },
  { name: "Toalha quente", detail: "Um momento para abrandar", price: "[PREÇO]" },
  { name: "Sobrancelhas", detail: "O detalhe que fecha o corte", price: "[PREÇO]" },
  { name: "Pigmentação", detail: "Acabamento e definição", price: "[PREÇO]" },
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function Home() {
  return <main>
    <div className="topline"><span>AMORA, PORTUGAL</span><span>DESDE 2005 <i>✳</i></span></div>
    <header className="nav wrap"><a className="brand" href="#inicio" aria-label="Cortes Belverde — início"><span className="brand-mark">CB<span>.</span></span><span className="brand-name">CORTES<br/>BELVERDE</span></a><nav aria-label="Navegação principal"><a href="#servicos">Serviços</a><a href="#historia">A barbearia</a><a href="#visita">Onde estamos</a></nav><a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">MARCAR CORTE <Arrow/></a></header>

    <section className="hero wrap" id="inicio"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line"/> BARBEARIA DE BAIRRO · AMORA</p><h1>O CORTE<br/>CERTO<span>.</span><br/><em>A BARBA<br/>AFIADA.</em></h1><div className="hero-bottom"><p>Sem pressas. Com atenção ao detalhe.<br/>O ofício levado a sério, desde 2005.</p><a className="round-link" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Marcar por WhatsApp"><Arrow/></a></div></div><div className="hero-art" aria-label="Composição gráfica editorial da barbearia"><div className="art-grid"/><div className="art-disc"><span>CB</span></div><div className="art-stamp">GOOD<br/>CUTS<br/>ONLY</div><div className="art-vertical">GUSTAVO · AMORA · PORTUGAL</div><div className="art-number">№ 01</div></div><div className="hero-index"><span>01 / 04</span><span>SCROLL PARA DESCOBRIR ↓</span><span>38°37' N · 9°07' W</span></div></section>

    <section className="ticker" aria-label="Especialidades"><div className="ticker-track"><span>CORTES COM CARÁCTER</span><b>✳</b><span>TRADIÇÃO DE BAIRRO</span><b>✳</b><span>DESDE 2005</span><b>✳</b><span>CORTES COM CARÁCTER</span><b>✳</b><span>TRADIÇÃO DE BAIRRO</span><b>✳</b></div></section>

    <section className="services section wrap" id="servicos"><div className="section-head"><div><p className="eyebrow">02 — O QUE FAZEMOS</p><h2>O BOM CORTE<br/><em>FALA POR SI.</em></h2></div><p className="section-intro">Clássico ou com personalidade. Cada corte é tratado com tempo, técnica e olho para o detalhe.</p></div><div className="service-list">{services.map((service, index) => <article className={service.featured ? "service featured" : "service"} key={service.name}><span className="service-no">0{index + 1}</span><div className="service-name"><h3>{service.name}</h3><p>{service.detail}</p></div><span className="service-price">{service.price}</span></article>)}</div><p className="price-note">Os restantes valores estão a ser atualizados. Confirma o preço no momento da marcação.</p><a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">FALAR SOBRE UM SERVIÇO <Arrow/></a></section>

    <section className="manifesto" id="historia"><div className="manifesto-inner wrap"><p className="eyebrow">03 — O OFÍCIO</p><div className="manifesto-grid"><h2>MAIS DO QUE<br/>UM CORTE.<br/><em>É NOSSO.</em></h2><div className="manifesto-copy"><span className="big-quote">“</span><p>Há coisas que não precisam de pressa. Uma boa conversa. Uma cadeira de barbeiro. O som da máquina e a atenção de quem sabe o que faz.</p><p>O Gustavo recebe a comunidade da Amora desde 2005. Aqui, cada pessoa entra como cliente e sai com vontade de voltar.</p><div className="signature">Gustavo <span>— barbeiro</span></div></div></div><div className="manifesto-foot"><span>TRABALHO HONESTO. RESULTADOS À ALTURA.</span><span>AMORA · DESDE 2005</span></div></div></section>

    <section className="visit section wrap" id="visita"><div className="section-head"><div><p className="eyebrow">04 — PASSA POR CÁ</p><h2>A TUA CADEIRA<br/><em>ESTÁ À ESPERA.</em></h2></div><p className="section-intro">Marca diretamente com o Gustavo. Sem complicações — uma mensagem chega.</p></div><div className="visit-grid"><div className="visit-card"><span className="card-label">ENCONTRA-NOS</span><h3>Praceta<br/>Gladíolos, 6</h3><p>2845-486 Amora, Portugal</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Praceta+Glad%C3%ADolos+6%2C+2845-486+Amora" target="_blank" rel="noreferrer">ABRIR NO MAPS <Arrow/></a></div><div className="visit-card hours"><span className="card-label">HORÁRIO</span><div className="hours-row"><span>Segunda — Sábado</span><strong>09:00 — 19:00</strong></div><div className="hours-row"><span>Domingo</span><strong>Fechado</strong></div><p className="hours-note">Para garantir o teu lugar, recomendamos marcação.</p></div><div className="visit-card rating"><span className="card-label">A COMUNIDADE AVALIA</span><div className="rating-number">5,0<span>/5</span></div><div className="stars" aria-label="5 estrelas">★★★★★</div><p>19 avaliações no Google</p><a className="text-link" href="https://www.google.com/search?q=Cortes+Belverde+Amora" target="_blank" rel="noreferrer">VER NO GOOGLE <Arrow/></a></div></div></section>

    <section className="final-cta"><div className="wrap final-inner"><p className="eyebrow">O PRÓXIMO CORTE É TEU</p><h2>VAMOS A ISSO<span>?</span></h2><a href={whatsapp} target="_blank" rel="noreferrer" className="final-button">MARCAR PELO WHATSAPP <Arrow/></a><p className="phone">+351 937 069 424</p></div></section>

    <footer className="footer wrap"><a className="brand" href="#inicio"><span className="brand-mark">CB<span>.</span></span><span className="brand-name">CORTES<br/>BELVERDE</span></a><p>O corte certo. A barba afiada.</p><a href="https://www.instagram.com/cortesbelverde/" target="_blank" rel="noreferrer">INSTAGRAM <Arrow/></a><span>© {new Date().getFullYear()} CORTES BELVERDE</span></footer>
    <a className="mobile-book" href={whatsapp} target="_blank" rel="noreferrer">MARCAR CORTE PELO WHATSAPP <Arrow/></a>
  </main>;
}
