import React from 'react';

export default function LegalCard({ clientName }: { clientName: string }) {
  return (
    <section className="card mt-6">
      <h3 className="text-lg font-semibold mb-2">Declaración legal y facturación</h3>
      <p className="text-neutral-300">
        La agencia declara haber cumplido con todas las tareas dentro del alcance correspondiente para <strong>{clientName}</strong>.
        Este documento y su contenido sirven como respaldo formal para la facturación de las fases finalizadas por la agencia.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 text-sm">
        <div>
          <div className="text-neutral-400 mb-2">Representante de la Agencia</div>
          <div className="h-12 border-b border-neutral-700"></div>
        </div>
        <div>
          <div className="text-neutral-400 mb-2">Representante del Cliente</div>
          <div className="h-12 border-b border-neutral-700"></div>
        </div>
      </div>
    </section>
  );
}
