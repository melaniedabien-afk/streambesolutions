'use client';
import React from 'react';
import type { Phase } from "@/data/clients";

export default function PhaseTable({ phases }: { phases: Phase[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-neutral-300">
          <tr>
            <th className="py-2 pr-4">Fase</th>
            <th className="py-2 pr-4">Incluye</th>
            <th className="py-2 pr-4">No incluye</th>
            <th className="py-2 pr-4">Estatus</th>
          </tr>
        </thead>
        <tbody>
          {phases.map((p, i) => (
            <tr key={i} className="border-t border-neutral-800 align-top">
              <td className="py-3 pr-4 font-medium">{p.name}</td>
              <td className="py-3 pr-4 text-neutral-300">
                {p.includes?.length ? <ul className="list-disc list-inside space-y-1">{p.includes.map((x, idx)=>(<li key={idx}>{x}</li>))}</ul> : "—"}
              </td>
              <td className="py-3 pr-4 text-neutral-400">
                {p.excludes?.length ? <ul className="list-disc list-inside space-y-1">{p.excludes.map((x, idx)=>(<li key={idx}>{x}</li>))}</ul> : "—"}
              </td>
              <td className="py-3 pr-4">
                {p.status === "Finalizada" ? (
                  <span className="badge badge-success">✅ Finalizada</span>
                ) : (
                  <span className="badge badge-na">N/A</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
