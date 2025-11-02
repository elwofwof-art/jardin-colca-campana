import React, { useEffect, useState } from 'react';
import Hero from './components/Hero.jsx';
import EjesGrid from './components/EjesGrid.jsx';
import PlanAccordion from './components/PlanAccordion.jsx';
export default function App() {
  const [cfg, setCfg] = useState(null);
  useEffect(() => {
    fetch('/api/config').then(res=>res.json()).then(setCfg).catch(err=>{console.error(err)});
  }, []);
  if(!cfg) return <div className="loading">Cargando...</div>;
  return (
    <div>
      <Hero cfg={cfg} />
      <main className="container">
        <section>
          <h2>Misión, Visión y Valores</h2>
          <div className="mv">
            <div><h3>Misión</h3><p>{cfg.site.subtitle}</p></div>
            <div><h3>Visión</h3><p>Ser una asociación unida y organizada.</p></div>
            <div><h3>Valores</h3><p>Transparencia, unidad, responsabilidad, participación y respeto al entorno.</p></div>
          </div>
        </section>
        <section>
          <h2>Ejes estratégicos</h2>
          <EjesGrid ejes={cfg.ejes_summary} />
        </section>
        <section>
          <h2>Plan de trabajo (completo)</h2>
          <PlanAccordion pdf={cfg.site.pdf} />
        </section>
        <section>
          <h2>Consejo Directivo</h2>
          <div className="consejo">
            <div className="card">
              <img src={cfg.candidato.foto} alt={cfg.candidato.nombre} />
              <h3>{cfg.candidato.nombre}</h3>
              <p>{cfg.candidato.biografia}</p>
            </div>
            <div className="card">
              <img src={cfg.vicepresidente.foto} alt={cfg.vicepresidente.nombre} />
              <h3>{cfg.vicepresidente.nombre}</h3>
              <p>{cfg.vicepresidente.biografia}</p>
            </div>
          </div>
          <ul>
            {cfg.consejo.map((c,i)=>(<li key={i}><strong>{c.cargo}:</strong> {c.nombre}</li>))}
          </ul>
        </section>
      </main>
      <footer className="footer">
        <div>
          <a href={cfg.site.youtube} target="_blank" rel="noreferrer">YouTube</a> •
          <a href={cfg.site.tiktok} target="_blank" rel="noreferrer">TikTok</a> •
          <a href={`https://wa.me/${cfg.site.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <div>© Lista Renovación — Jardín del Colca</div>
      </footer>
    </div>
  );
}
