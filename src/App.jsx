import React, { useEffect } from 'react'

export default function App() {
  const BRAND = {
    name: "Rozendo Advocacia",
    tagline: "Desde 2012",
    phone: "(21) 99890-7542",
    whatsapp: "https://wa.me/5521998907542?text=Ol%C3%A1%20Rozendo%20Advocacia!%20Vim%20pelo%20site%20e%20preciso%20de%20ajuda.",
    email: "rozendoadv@hotmail.com",
    instagram: { handle: "rozendoadvocacia", url: "https://instagram.com/rozendoadvocacia" },
    facebook: "https://www.facebook.com/share/1EK4E1xThY/?mibextid=wwXIfr",
    address: "Atendimento Digital em todo o Brasil • Rio de Janeiro/RJ",
    colorBg: "#0B1C2E",
    accent: "#F47A1F",
    accent2: "#F99B3E",
    logo: "/logo.svg",
  };

  const AREAS = [
    {
      slug: "civil-consumidor",
      title: "Direito Civil e do Consumidor",
      highlights: [
        "Negativação indevida",
        "Descontos indevidos",
        "TOI e energia/água/internet (cortes e refaturamento)",
        "RMC/Cartão consignado (desconto em benefício ou folha)",
        "Busca e apreensão",
        "Juros abusivos",
        "Contas canceladas com saldo, sem prévio aviso",
        "Penhoras de diversas espécies",
        "Direito Imobiliário: ações de despejo, contratos de aluguel, defesa de posse e propriedade, leilões",
      ],
    },
    {
      slug: "negativacao",
      title: "Negativação Indevida",
      highlights: ["Indenização", "Exclusão do débito", "Tutela de urgência"],
    },
    {
      slug: "toi",
      title: "TOI / Energia Elétrica",
      highlights: ["Anulação de TOI", "Refaturamento", "Danos morais"],
    },
    {
      slug: "rmc",
      title: "Consumidor — RMC e Consignado",
      highlights: ["Cancelamento", "Repetição de indébito", "Cessação de descontos"],
    },
    {
      slug: "familia",
      title: "Direito de Família",
      highlights: ["Divórcio e partilha", "Guarda, visitação e alimentos", "Execução de pensão"],
    },
    {
      slug: "previdenciario",
      title: "Direito Previdenciário",
      highlights: [
        "Aposentadorias",
        "BPC/LOAS",
        "Revisões e restabelecimentos",
        "Direitos da Pessoa Autista (TEA) — BPC/LOAS, isenções e prioridade legal",
      ],
    },
    {
      slug: "juros-abusivos",
      title: "Juros Abusivos",
      highlights: ["Revisão contratual", "Redução de encargos", "Recálculo de parcelas e quitação"],
    },
    {
      slug: "busca-apreensao",
      title: "Busca e Apreensão",
      highlights: ["Defesa contra apreensão indevida", "Depósito judicial", "Acordos e purgação da mora"],
    },
    {
      slug: "direito-imobiliario",
      title: "Direito Imobiliário",
      highlights: ["Ações de despejo", "Contratos de aluguel", "Defesa de posse e propriedade", "Leilões"],
    },
    {
      slug: "contas-canceladas",
      title: "Contas Canceladas",
      highlights: [
        "Reativação ou liberação de saldo",
        "Cancelamento sem prévio aviso",
        "Penhoras e bloqueios (diversas espécies)",
      ],
    },
    {
      slug: "corte-servicos",
      title: "Corte de Energia/Água/Internet",
      highlights: ["Religação", "Refaturamento", "Danos morais"],
    },
    {
      slug: "bolsa-familia",
      title: "Benefícios Sociais — Bolsa Família",
      highlights: ["Descontos indevidos", "Bloqueio/suspensão", "Recadastro e defesa administrativa"],
    },
  ];

  const priorities = new Map([
    ["civil-consumidor", 0],
    ["negativacao", 1],
    ["toi", 2],
    ["rmc", 3],
    ["familia", 4],
    ["previdenciario", 5],
  ]);

  const getPriority = slug => {
    const v = priorities.get(slug);
    return typeof v === "number" ? v : 999;
  };

  const ordered = [...AREAS].sort((a, b) => {
    const pa = getPriority(a.slug);
    const pb = getPriority(b.slug);
    if (pa !== pb) return pa - pb;
    return a.title.localeCompare(b.title);
  });

  // Simple path->anchor mapping (supports legacy routes like /rmc etc.)
  useEffect(() => {
    const path = window.location.pathname.replace(/^\\/+/, '');
    if (path && document.getElementById(path)) {
      document.getElementById(path).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div
      style={{
        fontFamily:
          "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial",
        background: BRAND.colorBg,
        color: "#F8FAFC",
      }}
    >
      <style>{`
        :root{--accent:${'${BRAND.accent}'};--accent2:${'${BRAND.accent2}'};--bg:${'${BRAND.colorBg}'}}
        *{box-sizing:border-box}
        a{color:#fff;text-decoration:none}
        .container{max-width:1100px;margin:0 auto;padding:0 16px}
        .nav{position:sticky;top:0;z-index:20;backdrop-filter:saturate(120%) blur(6px);background:rgba(11,28,46,.7);border-bottom:1px solid rgba(255,255,255,.08)}
        .row{display:flex;align-items:center;justify-content:space-between;height:64px}
        .logo{display:flex;align-items:center;gap:12px}
        .badge{display:block;font-size:11px;opacity:.7}
        .title-gradient{background-image:linear-gradient(to right, var(--accent), var(--accent2));-webkit-background-clip:text;background-clip:text;color:transparent}
        .link-gradient{background-image:linear-gradient(to right, var(--accent), var(--accent2));-webkit-background-clip:text;background-clip:text;color:transparent;transition:filter .2s ease}
        .link-gradient:hover{filter:brightness(1.1)}
        .hero{position:relative}
        .hero-bg{position:absolute;inset:0;background:radial-gradient(1000px 500px at 10% 10%, rgba(244,122,31,.18), transparent 60%),radial-gradient(800px 400px at 90% 10%, rgba(255,255,255,.06), transparent 60%);}
        .hero-grid{display:grid;grid-template-columns:1fr;gap:28px;padding:64px 0}
        @media(min-width:900px){.hero-grid{grid-template-columns:1.2fr .8fr;padding:96px 0}}
        .btn{display:inline-flex;align-items:center;gap:8px;border-radius:14px;padding:12px 18px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);color:#fff}
        .btn:hover{background:rgba(255,255,255,.16)}
        .btn-wa{background:var(--accent);border-color:transparent}
        .btn-wa:hover{filter:brightness(.92)}
        .card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:18px}
        .grid{display:grid;gap:16px}
        .grid-areas{grid-template-columns:repeat(1,minmax(0,1fr))}
        @media(min-width:700px){.grid-areas{grid-template-columns:repeat(2,1fr)}}
        @media(min-width:1024px){.grid-areas{grid-template-columns:repeat(3,1fr)}}
        .fab{position:fixed;right:20px;bottom:20px;height:56px;width:56px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:var(--accent);box-shadow:0 10px 30px rgba(0,0,0,.35)}
        .fab:hover{transform:translateY(-1px)}
        .list{font-size:14px;opacity:.95}
        .list li{margin:6px 0}
        .footer{border-top:1px solid rgba(255,255,255,.08);padding:18px 0;color:rgba(255,255,255,.8);font-size:14px}
      `}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="container">
          <div className="row">
            <a href="#inicio" className="logo">
              <img
                src={BRAND.logo}
                alt="Logo Rozendo Advocacia"
                style={{ height: 40, width: "auto" }}
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
              <div>
                <strong style={{ letterSpacing: 0.2 }}>Rozendo Advocacia</strong>
                <span className="badge">{BRAND.tagline}</span>
              </div>
            </a>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <a className="link-gradient" href="#atuacao">Áreas</a>
              <a className="link-gradient" href="#sobre">Sobre</a>
              <a className="link-gradient" href="#contato">Contato</a>
              <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn btn-wa">WhatsApp</a>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="inicio" className="hero">
        <div className="hero-bg" />
        <div className="container hero-grid">
          <div>
            <h1 className="title-gradient" style={{fontSize:40,lineHeight:1.1,margin:0}}>Rozendo Advocacia</h1>
            <div style={{marginTop:6}}><span className="badge">{BRAND.tagline}</span></div>
            <p style={{marginTop:16,opacity:.95,maxWidth:680}}>
              Um escritório com mais de 13 anos de atuação sólida e credibilidade, somando cerca de 5 mil processos. Atuação estratégica em Direito Civil, do Consumidor e de Família, além de Previdenciário — sempre com foco em resultados práticos e atendimento digital em todo o Brasil.
            </p>
            <p style={{marginTop:12,fontStyle:'italic',opacity:.95}}>“seu direito é a nossa responsabilidade”</p>
            <div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:16}}>
              <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn btn-wa">Fale agora</a>
              <a href="#atuacao" className="btn">Áreas de atuação</a>
            </div>
          </div>
          <div>
            <div className="card">
              <strong>Atendimento imediato</strong>
              <ul className="list" style={{marginTop:10}}>
                <li>• Avaliação inicial gratuita e sem compromisso</li>
                <li>• Envio de documentos pelo WhatsApp ou e‑mail</li>
                <li>• Contrato digital e assinatura eletrônica</li>
              </ul>
              <div style={{display:'grid',gap:10,marginTop:16}}>
                <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn btn-wa">Quero falar agora</a>
                <a href={`mailto:${BRAND.email}`} className="btn" rel="noopener noreferrer">Enviar um e‑mail</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ÁREAS */}
      <section id="atuacao" style={{padding:"56px 0",borderTop:"1px solid rgba(255,255,255,.08)"}}>
        <div className="container">
          <h2 className="title-gradient" style={{fontSize:30,marginBottom:18}}>Áreas de Atuação</h2>
          <div className="grid grid-areas">
            {ordered.map((a)=> (
              <a key={a.slug} href={`#${a.slug}`} className="card" style={{textDecoration:'none'}}>
                <strong className="title-gradient" style={{display:'block',marginBottom:8}}>{a.title}</strong>
                <p style={{opacity:.95,fontSize:14}}>{a.highlights.join(" • ")}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* DETALHES */}
      <section style={{padding:"40px 0",borderTop:"1px solid rgba(255,255,255,.08)"}}>
        <div className="container grid" style={{gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))'}}>
          {ordered.map((a)=> (
            <div id={a.slug} key={a.slug} className="card">
              <strong className="title-gradient">{a.title}</strong>
              <p style={{opacity:.95,fontSize:14,marginTop:8}}>Atendimento especializado em {a.title.toLowerCase()}.
                Estratégia processual, provas robustas e pedidos bem fundamentados.
              </p>
              <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="btn btn-wa" style={{marginTop:12}}>Quero orientação</a>
            </div>
          ))}
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" style={{padding:"56px 0",borderTop:"1px solid rgba(255,255,255,.08)"}}>
        <div className="container" style={{display:'grid',gap:24,gridTemplateColumns:'1fr'}}>
          <h2 className="title-gradient" style={{fontSize:30}}>Sobre o Escritório</h2>
          <p style={{opacity:.95,maxWidth:900}}>
            Fundado e liderado pelo advogado André Rozendo, o escritório integra técnica, experiência e comunicação clara.
            Nosso compromisso é oferecer soluções jurídicas eficazes, com foco na prevenção de riscos, reparação de danos e recuperação de créditos
            para pessoas físicas e pequenas empresas.
          </p>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" style={{padding:"56px 0",borderTop:"1px solid rgba(255,255,255,.08)"}}>
        <div className="container" style={{display:'grid',gap:16,gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))'}}>
          <div className="card">
            <strong>Celular / WhatsApp</strong>
            <p style={{marginTop:6}}><a className="link-gradient" href={BRAND.whatsapp} target="_blank" rel="noreferrer">{BRAND.phone}</a></p>
          </div>
          <div className="card">
            <strong>E‑mail</strong>
            <p style={{marginTop:6}}><a className="link-gradient" href={`mailto:${BRAND.email}`}>{BRAND.email}</a></p>
          </div>
          <div className="card">
            <strong>Instagram</strong>
            <p style={{marginTop:6}}><a className="link-gradient" href={BRAND.instagram.url} target="_blank" rel="noreferrer">@{BRAND.instagram.handle}</a></p>
          </div>
          <div className="card">
            <strong>Facebook</strong>
            <p style={{marginTop:6}}><a className="link-gradient" href={BRAND.facebook} target="_blank" rel="noreferrer">facebook.com/rozendo.advocacia</a></p>
          </div>
          <div className="card">
            <strong>Endereço</strong>
            <p style={{marginTop:6,opacity:.9}}>{BRAND.address}</p>
          </div>
        </div>
      </section>

      {/* DEV-TESTS (não impactam UI) */}
      {(() => {
        try {
          const first4 = ordered.slice(0,4).map(x=>x.slug).join(',');
          if (first4 !== 'civil-consumidor,negativacao,toi,rmc') {
            console.warn('[TEST] Ordem inicial incorreta:', first4);
          }
          const civil = AREAS.find(a=>a.slug==='civil-consumidor');
          if (civil) {
            const txt = civil.highlights.join(' ');
            if (!/Busca e apreensão/i.test(txt)) console.warn('[TEST] Falta "Busca e apreensão" em Civil/Consumidor');
            if (!/Juros abusivos/i.test(txt)) console.warn('[TEST] Falta "Juros abusivos" em Civil/Consumidor');
            if (/pix|fraudes/i.test(txt)) console.warn('[TEST] Civil/Consumidor NÃO deve ter PIX/fraudes');
          }
        } catch(e) { console.warn('[TEST] falha nos testes de dev:', e); }
        return null;
      })()}

      {/* FAB WhatsApp */}
      <a href={BRAND.whatsapp} target="_blank" rel="noreferrer" className="fab" aria-label="Abrir WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="#fff" aria-hidden>
          <path d="M20.52 3.48A11.94 11.94 0 0 0 12.06 0C5.51 0 .2 5.31.2 11.85c0 2.09.55 4.13 1.6 5.94L0 24l6.4-1.73a11.78 11.78 0 0 0 5.66 1.46h.01c6.55 0 11.86-5.31 11.86-11.86 0-3.17-1.24-6.15-3.41-8.33Z" opacity="0"/>
          <path d="M16.44 12.86c-.27-.13-1.59-.79-1.84-.88-.24-.09-.42-.13-.6.13-.18.26-.69.87-.84 1.05-.15.18-.32.2-.58.06-.27-.13-1.11-.41-2.11-1.32-.78-.7-1.31-1.54-1.47-1.8-.16-.26-.02-.4.12-.54.12-.11.27-.29.41-.43.14-.14.18-.24.27-.42.09-.18.05-.32-.02-.45-.06-.13-.6-1.44-.83-1.98-.22-.52-.43-.45-.6-.45h-.52c-.18 0-.45.06-.69.33-.24.26-.92.9-.92 2.2 0 1.3.95 2.54 1.08 2.7.14.18 1.85 2.84 4.47 3.86.63.27 1.12.43 1.51.56.63.2 1.21.17 1.67.1.51-.08 1.58-.65 1.8-1.27.22-.63.22-1.16.15-1.27-.07-.11-.24-.17-.51-.3Z"/>
        </svg>
      </a>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container" style={{display:'flex',justifyContent:'space-between',gap:12,flexWrap:'wrap'}}>
          <div>© {new Date().getFullYear()} Rozendo Advocacia • rozendo.com.br</div>
          <div>OAB/RJ — Atuação em todo o Brasil (atendimento digital)</div>
        </div>
      </footer>
    </div>
  )
}
