import React from 'react';
export default function EjesGrid({ejes}){
  return (
    <div className="ejes-grid">
      {ejes.map(e=>(
        <div className="eje-card" key={e.id}>
          <h4>{e.titulo}</h4>
          <p className="meta">{e.meta}</p>
        </div>
      ))}
    </div>
  );
}
