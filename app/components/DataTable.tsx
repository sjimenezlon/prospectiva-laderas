"use client";

import { generarProyecciones, estimarDemandaHidrica, type ModeloProyeccion } from "../lib/data";

interface Props {
  modelo: ModeloProyeccion;
  yearHasta: number;
}

export default function DataTable({ modelo, yearHasta }: Props) {
  const datos = generarProyecciones(modelo, yearHasta);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-white/10">
            <th className="text-left p-2 text-gray-400 font-medium">Año</th>
            <th className="text-right p-2 text-[#00843D] font-medium">Energía</th>
            <th className="text-right p-2 text-[#00b4d8] font-medium">Acueducto</th>
            <th className="text-right p-2 text-[#e63946] font-medium">Brecha</th>
            <th className="text-right p-2 text-gray-400 font-medium">Brecha %</th>
            <th className="text-right p-2 text-[#457b9d] font-medium">Demanda (L/s)</th>
            <th className="text-center p-2 text-gray-400 font-medium">Tipo</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((d) => (
            <tr
              key={d.year}
              className={`border-b border-white/5 hover:bg-white/5 transition-colors
                ${d.tipo === "proyectado" ? "bg-cyan-500/5" : ""}`}
            >
              <td className="p-2 font-mono font-semibold text-white">{d.year}</td>
              <td className="p-2 text-right font-mono text-[#00843D]">{d.energia.toLocaleString()}</td>
              <td className="p-2 text-right font-mono text-[#00b4d8]">{d.acueducto.toLocaleString()}</td>
              <td className="p-2 text-right font-mono text-[#e63946] font-semibold">{d.brecha.toLocaleString()}</td>
              <td className="p-2 text-right font-mono text-gray-400">
                {d.energia > 0 ? ((d.brecha / d.energia) * 100).toFixed(1) : 0}%
              </td>
              <td className="p-2 text-right font-mono text-[#457b9d]">
                {estimarDemandaHidrica(d.brecha).toFixed(0)}
              </td>
              <td className="p-2 text-center">
                {d.tipo === "proyectado" ? (
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-cyan-500/20 text-cyan-400">Proy.</span>
                ) : (
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-green-500/20 text-green-400">Real</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
