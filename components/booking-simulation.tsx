"use client";

import { useEffect, useMemo, useState } from "react";

const services = [
  { name: "Tesoura + Máquina", description: "Corte completo com lavagem e finalização.", price: 14, duration: 45, group: "Corte" },
  { name: "Degradé", description: "Degradé preciso, com lavagem e finalização.", price: 16, duration: 45, group: "Corte" },
  { name: "Barboterapia", description: "Toalha quente e tratamento de sobrancelhas.", price: 10, duration: 30, group: "Barba" },
  { name: "Pintura / Pigmentação", description: "Para cabelo ou barba. Ajuda a disfarçar falhas.", price: 10, duration: 30, group: "Acabamento" },
];

const times = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"];

function dateOptions() {
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  return Array.from({ length: 30 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    return {
      key: date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0"),
      day: date.toLocaleDateString("pt-PT", { weekday: "short" }).replace(".", ""),
      number: date.getDate(),
      month: date.toLocaleDateString("pt-PT", { month: "short" }).replace(".", ""),
      full: date.toLocaleDateString("pt-PT", { weekday: "long", day: "numeric", month: "long" }),
      closed: date.getDay() === 0,
    };
  });
}

function euro(value: number) {
  return value.toFixed(2).replace(".", ",") + " €";
}

export default function BookingSimulation() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [showAllDays, setShowAllDays] = useState(false);
  const days = useMemo(dateOptions, []);
  const chosenDay = days.find((day) => day.key === selectedDate);
  const chosenServices = services.filter((_, index) => selectedServices.includes(index));
  const total = chosenServices.reduce((sum, service) => sum + service.price, 0);
  const duration = chosenServices.reduce((sum, service) => sum + service.duration, 0);

  useEffect(() => {
    const onTrigger = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const trigger = target?.closest("[data-booking-trigger]");
      if (!trigger) return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener("click", onTrigger);
    return () => document.removeEventListener("click", onTrigger);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function close() {
    setOpen(false);
  }

  function toggleService(index: number) {
    setSelectedServices((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : current.length < 10 ? [...current, index] : current,
    );
  }

  function restart() {
    setStep(1);
    setSelectedServices([]);
    setSelectedDate("");
    setSelectedTime("");
    setName("");
    setPhone("");
    setEmail("");
    setShowAllDays(false);
  }

  return (
    <>
      {open && (
        <div className="booking-demo-layer" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
          <section className="booking-demo-drawer" role="dialog" aria-modal="true" aria-labelledby="booking-demo-title">
            <header className="booking-demo-header">
              <div className="booking-demo-brand">
                <span className="booking-demo-mark">CB<span>.</span></span>
                <span><strong>CORTES BELVERDE</strong><small>Marcações online</small></span>
              </div>
              <button className="booking-demo-close" onClick={close} aria-label="Fechar marcação">×</button>
            </header>
            <div className="booking-demo-progress" aria-label={"Passo " + Math.min(step, 3) + " de 3"}>
              {[1, 2, 3].map((item) => <span key={item} className={step >= item ? "is-active" : ""} />)}
            </div>
            <div className="booking-demo-content">
              {step < 4 && (
                <div className="booking-demo-intro">
                  <p className="booking-demo-kicker">MARCAÇÃO ONLINE <span>·</span> PASSO 0{step}</p>
                  <h2 id="booking-demo-title">{step === 1 ? "O que vamos fazer?" : step === 2 ? "Escolhe o teu horário." : "Só falta conhecermo-nos."}</h2>
                  <p>{step === 1 ? "Seleciona um ou mais serviços para a tua visita." : step === 2 ? "Escolhe o dia e a hora que te dão mais jeito." : "Preenche os teus dados para terminar a simulação."}</p>
                </div>
              )}
              {step === 1 && (
                <div className="booking-demo-service-list">
                  {services.map((service, index) => {
                    const active = selectedServices.includes(index);
                    return (
                      <button key={service.name} className={"booking-demo-service " + (active ? "is-selected" : "")} onClick={() => toggleService(index)} aria-pressed={active}>
                        <span className="booking-demo-service-check">{active ? "✓" : "+"}</span>
                        <span className="booking-demo-service-copy"><small>{service.group}</small><strong>{service.name}</strong><span>{service.description}</span></span>
                        <span className="booking-demo-service-price">{euro(service.price)}</span>
                      </button>
                    );
                  })}
                  <p className="booking-demo-hint">Podes selecionar vários serviços na mesma visita.</p>
                </div>
              )}
              {step === 2 && (
                <div className="booking-demo-schedule">
                  <div className="booking-demo-barber"><span className="booking-demo-avatar">G</span><span><small>O TEU BARBEIRO</small><strong>Gustavo</strong></span><span className="booking-demo-auto">Selecionado</span></div>
                  <div className="booking-demo-date-head"><strong>Escolhe o dia</strong><span>Próximos 30 dias</span></div>
                  <div className="booking-demo-days">
                    {(showAllDays ? days : days.slice(0, 7)).map((day) => (
                      <button key={day.key} disabled={day.closed} onClick={() => { setSelectedDate(day.key); setSelectedTime(""); }} className={"booking-demo-day " + (selectedDate === day.key ? "is-selected" : "") + (day.closed ? " is-closed" : "")}>
                        <small>{day.day}</small><strong>{day.number}</strong><span>{day.month}</span>
                      </button>
                    ))}
                  </div>
                  <button className="booking-demo-more-days" onClick={() => setShowAllDays((value) => !value)}>{showAllDays ? "Mostrar menos" : "Ver mais dias"} <span>{showAllDays ? "−" : "+"}</span></button>
                  <div className="booking-demo-time-head"><strong>Horários disponíveis</strong>{chosenDay && <span>{chosenDay.full}</span>}</div>
                  {!selectedDate ? <p className="booking-demo-empty">Seleciona primeiro um dia para veres os horários.</p> : (
                    <div className="booking-demo-times">{times.filter((_, index) => (Number(selectedDate.slice(-2)) + index) % 7 !== 0).map((time) => (
                      <button key={time} onClick={() => setSelectedTime(time)} className={selectedTime === time ? "is-selected" : ""}>{time}</button>
                    ))}</div>
                  )}
                  <p className="booking-demo-hint">Domingo: folga · Horários apresentados apenas para demonstração.</p>
                </div>
              )}
              {step === 3 && (
                <div className="booking-demo-customer">
                  <div className="booking-demo-summary">
                    <div><small>SERVIÇOS</small><strong>{chosenServices.map((service) => service.name).join(" + ")}</strong></div>
                    <div><small>DATA E HORA</small><strong>{chosenDay?.full} · {selectedTime}</strong></div>
                    <div><small>BARBEIRO</small><strong>Gustavo</strong></div>
                    <div className="booking-demo-total"><small>TOTAL ESTIMADO · {duration} MIN</small><strong>{euro(total)}</strong></div>
                  </div>
                  <label>Nome completo<input value={name} onChange={(event) => setName(event.target.value)} placeholder="O teu nome" autoComplete="name" /></label>
                  <label>Telemóvel<input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+351 9xx xxx xxx" inputMode="tel" autoComplete="tel" /></label>
                  <label>Email <span>(opcional)</span><input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nome@email.com" inputMode="email" autoComplete="email" /></label>
                </div>
              )}
              {step === 4 && (
                <div className="booking-demo-success">
                  <span className="booking-demo-success-icon">✓</span>
                  <p className="booking-demo-kicker">SIMULAÇÃO CONCLUÍDA</p>
                  <h2>Assim seria a tua marcação.</h2>
                  <p>O percurso de marcação está completo. Nesta demonstração não foi criada nenhuma reserva nem enviado qualquer dado.</p>
                  <div className="booking-demo-summary">
                    <div><small>NOME</small><strong>{name}</strong></div>
                    <div><small>SERVIÇOS</small><strong>{chosenServices.map((service) => service.name).join(" + ")}</strong></div>
                    <div><small>DATA E HORA</small><strong>{chosenDay?.full} · {selectedTime}</strong></div>
                    <div><small>BARBEIRO</small><strong>Gustavo</strong></div>
                    <div className="booking-demo-total"><small>TOTAL ESTIMADO</small><strong>{euro(total)}</strong></div>
                  </div>
                  <button className="booking-demo-primary booking-demo-restart" onClick={restart}>Experimentar novamente</button>
                </div>
              )}
            </div>
            {step < 4 && (
              <footer className="booking-demo-footer">
                <div className="booking-demo-footer-total"><small>{step === 1 ? selectedServices.length + " serviço(s)" : step === 2 ? "Duração estimada" : "Total estimado"}</small><strong>{step === 1 ? euro(total) : step === 2 ? duration + " min · " + euro(total) : euro(total)}</strong></div>
                <div className="booking-demo-footer-actions">
                  {step > 1 && <button className="booking-demo-back" onClick={() => setStep((value) => value - 1)}>Voltar</button>}
                  <button className="booking-demo-primary" disabled={step === 1 ? selectedServices.length === 0 : step === 2 ? !selectedDate || !selectedTime : !name.trim() || phone.replace(/\D/g, "").length < 9} onClick={() => setStep((value) => value + 1)}>{step === 3 ? "Concluir simulação" : "Continuar"} <span>→</span></button>
                </div>
              </footer>
            )}
            <div className="booking-demo-disclaimer"><span /> Demonstração visual · Sem reservas reais</div>
          </section>
        </div>
      )}
    </>
  );
}
