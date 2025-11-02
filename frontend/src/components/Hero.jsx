import React from 'react';
export default function Hero({cfg}){
  return (
    <header className="hero">
      <div className="hero-left">
        <h1>{cfg.site.subtitle}</h1>
        <p>{cfg.site.title}</p>
        <div className="cta">
          <a className="btn" href={`https://wa.me/${cfg.site.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="btn outline" href={cfg.site.pdf}>📄 Descargar Plan</a>
        </div>
      </div>
      <div className="hero-right">
        <img src={cfg.candidato.foto} alt={cfg.candidato.nombre} />
      </div>
    </header>
  );
}
