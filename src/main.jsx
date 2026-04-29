import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  ClipboardCheck,
  MapPinned,
  Menu,
  MessageCircle,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import "./styles.css";

const whatsappUrl =
  "https://wa.me/5500000000000?text=Quero%20minha%20auditoria%20gratuita%20da%20demanda%20local";

const whatsappWidgetUrl =
  "https://wa.me/5547988478611?text=Quero%20minha%20consultoria%20gratuita%20da%20demanda%20local";

const fitItems = [
  "Dentista ou dono de clínica de implante que já investiu em tráfego e se frustrou",
  "Clínica que quer previsibilidade, sem depender só de indicação",
  "Decisor que prefere validar com dados antes de investir",
  "Operação que consegue responder WhatsApp com mínima estrutura",
];

const notFitItems = [
  "Quem busca volume de mensagens sem filtro",
  "Quem compete por preço baixo como estratégia principal",
  "Clínica sem capacidade de resposta rápida",
  "Quem espera resultado sem investimento mínimo",
];

const steps = [
  {
    icon: MapPinned,
    title: "Diagnóstico da sua cidade",
    text: "Analisamos a demanda local por implante e mostramos onde o dinheiro se perde entre anúncio, página e atendimento.",
  },
  {
    icon: Target,
    title: "Estrutura de captação",
    text: "Criamos Google Search local e landing page específica para implante, com mensagem alinhada a intenção real de busca.",
  },
  {
    icon: MessageCircle,
    title: "Triagem no WhatsApp",
    text: "Organizamos uma entrada simples para priorizar quem tem perfil de implante e reduzir curiosos no atendimento.",
  },
  {
    icon: BarChart3,
    title: "Previsibilidade com baixo risco",
    text: "Acompanhamos conversas qualificadas e agendamentos, com modelo mensal e otimização semanal antes de escalar.",
  },
];

const objections = [
  ["Já tentei tráfego e não funcionou", "O problema geralmente é campanha genérica sem página dedicada e sem triagem."],
  ["Minha cidade é pequena", "O foco não é volume. É capturar a intenção local certa."],
  ["Não tenho equipe para atender", "Começamos com poucos contatos mais qualificados e triagem direta."],
  ["Não quero contrato longo", "Modelo mensal, sem fidelidade. Você decide com base em resultado real."],
  ["Lead de implante é caro", "Em implante, paciente que agenda e fecha vale mais que volume barato."],
];

const included = [
  "Auditoria gratuita da demanda local",
  "Plano inicial de captação e triagem",
  "Campanha Google Search por cidade e intenção",
  "Landing page dedicada ao implante",
  "CTA único para WhatsApp com qualificação",
  "Otimização semanal de campanha e copy",
];

function App() {
  return (
    <main>
      <section className="hero">
        {/* <header className="nav">
          <a className="brand" href="#top" aria-label="Implant Leads">
            
            <span>Implant Leads</span>
          </a>
          <nav aria-label="Principal">
            <a href="#processo">Como funciona</a>
            <a href="#oferta">Oferta</a>
            <a href="#duvidas">Objeções</a>
          </nav>
          
          sanduiche
        </header> */}

        <div className="hero-grid" id="top">
          <div className="hero-copy">
            <p className="hero-badge">
              <ClipboardCheck size={20} />
              <span>Agenda vazia?</span>
            </p>

            <div className="hero-title" aria-label="Gere pacientes de IMPLANTE todos os dias">
              <span className="hero-title-line">Gere pacientes de</span>
              <span className="hero-title-accent">IMPLANTE</span>
              <span className="hero-title-line">todos os dias</span>
            </div>

            <span className="hero-divider" aria-hidden="true" />
            <p className="lead">
              Estratégias com previsibilidade de captação de <strong>leads qualificados</strong> para clínicas que buscam conversas com pacientes prontos para decidir
            </p>
            <div className="hero-actions">
              <a className="primary-button" href={whatsappUrl}>
                <WhatsAppIcon className="whatsapp-button-icon" />
                Fale direto
                <ChevronRight size={20} />
              </a>
            </div>

            <p className="hero-support">
              <ShieldCheck size={20} />
              Conheça a demanda para sua cidade
            </p>
           
          </div>

          <div className="hero-visual" aria-label="Painel de previsibilidade">
            <img src="/assets/consultant-removebg-preview.png" alt="Especialista em captação para clínicas" />
            <div className="float-card card-bottom">
              <span className="metric-icon">
                <TrendingUp size={20} />
              </span>
              <span>
                <strong>+65%</strong>
                Implantes instalados
              </span>

              {/* Dr. Christian Gonçalves */}
              {/* Msc. em Implantes Dentários */}
            </div>
          </div>
        </div>
      </section>

      <section className="statement">
        <p>
          Ajudamos implantodontistas que já se frustraram com tráfego a voltar a captar
          <span> pacientes qualificados</span>, sem repetir campanha genérica e começando por
          uma auditoria da sua cidade.
        </p>
      </section>

      <section className="split section-band">
        <div className="section-heading">
          <p className="eyebrow dark">Encaixe</p>
          <h2>Para quem essa estrutura faz sentido</h2>
        </div>
        <div className="fit-grid">
          <Checklist title="Para quem é" items={fitItems} tone="positive" />
          <Checklist title="Para quem não é" items={notFitItems} tone="muted" />
        </div>
      </section>

      <section className="process" id="processo">
        <div className="section-heading centered">
          <p className="eyebrow dark">Processo</p>
          <h2>Google Ads, página e WhatsApp trabalhando como uma só estrutura</h2>
        </div>
        <div className="step-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.title}>
              <div className="icon-shell">
                <step.icon size={22} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="objections" id="duvidas">
        <div className="section-heading">
          <p className="eyebrow dark">Risco reduzido</p>
          <h2>As dúvidas que normalmente travam a próxima tentativa</h2>
        </div>
        <div className="objection-list">
          {objections.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="offer" id="oferta">
        <div className="offer-copy">
          <p className="eyebrow">Oferta objetiva</p>
          <h2>Captação de pacientes de implante para clínicas que querem previsibilidade</h2>
          <p>
            Modelo mensal, sem fidelidade, orientado por lead qualificado e agendamento.
            Requer verba mínima de mídia e capacidade de atendimento.
          </p>
          <a className="primary-button" href={whatsappUrl}>
            Quero minha consultoria<MousePointerClick size={18} />
          </a>
        </div>
        <div className="included">
          {included.map((item) => (
            <div key={item}>
              <Check size={18} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <ShieldCheck size={32} />
        <h2>Sua agenda de implante não precisa depender de sorte.</h2>
        <p>
          Veja, com dados da sua própria cidade, como estruturar uma captação previsível de
          pacientes qualificados.
        </p>
        
      </section>
    </main>
  );
}

function Checklist({ title, items, tone }) {
  return (
    <article className={`checklist ${tone}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <Check size={17} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16.02 4.8A11.13 11.13 0 0 0 6.6 21.86L5.2 27l5.28-1.38a11.1 11.1 0 0 0 5.53 1.48h.01A11.15 11.15 0 0 0 27.2 15.98 11.17 11.17 0 0 0 16.02 4.8Zm0 20.4h-.01a9.23 9.23 0 0 1-4.7-1.29l-.34-.2-3.13.82.84-3.05-.22-.35a9.24 9.24 0 1 1 7.56 4.07Zm5.06-6.92c-.28-.14-1.64-.8-1.89-.9-.25-.09-.43-.14-.61.14-.18.28-.7.9-.86 1.08-.16.19-.32.21-.6.07-.28-.14-1.17-.43-2.23-1.38a8.36 8.36 0 0 1-1.54-1.92c-.16-.28-.02-.43.12-.57.13-.13.28-.32.41-.48.14-.16.19-.28.28-.46.09-.19.05-.35-.02-.49-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.45-.61-.46h-.53c-.18 0-.49.07-.74.35-.25.28-.97.95-.97 2.31 0 1.36 1 2.68 1.13 2.86.14.18 1.96 3 4.76 4.2.66.29 1.18.46 1.59.59.67.21 1.28.18 1.76.11.54-.08 1.64-.67 1.87-1.31.23-.65.23-1.2.16-1.31-.07-.12-.25-.19-.53-.32Z" />
    </svg>
  );
}

function WhatsAppWidget() {
  return (
    <a
      className="wa-widget"
      href={whatsappWidgetUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}

createRoot(document.getElementById("root")).render(
  <>
    <App />
    <WhatsAppWidget />
  </>
);
