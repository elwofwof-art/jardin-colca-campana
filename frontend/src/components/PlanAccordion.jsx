import React from 'react';
export default function PlanAccordion({pdf}){
  return (
    <div>
      <p>Descarga el plan completo para ver actividades, cronograma e indicadores.</p>
      <a className="btn" href={pdf} target="_blank" rel="noreferrer">📄 Descargar Plan completo (PDF)</a>
    </div>
  );
}
