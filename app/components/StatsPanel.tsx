"use client";

import { clientData, tasaCrecimientoAnual, estimarDemandaHidrica, estimarRedNecesaria, generarProyecciones, type ModeloProyeccion } from "../lib/data";

interface Props {
  modelo: ModeloProyeccion;
  yearSeleccionado: number;
}

export default function StatsPanel({ modelo, yearSeleccionado }: Props) {
  const ultimo = clientData[clientData.length - 1];
  const tasaE = tasaCrecimientoAnual("energia");
  const tasaA = tasaCrecimientoAnual("acueducto");

  // Obtener proyección para año seleccionado
  const proyecciones = generarProyecciones(modelo, Math.max(yearSeleccionado, 2026));
  const proyAnio = proyecciones.find(p => p.year === yearSeleccionado) || proyecciones[proyecciones.length - 1];

  const demandaBrechaProyectada = estimarDemandaHidrica(proyAnio.brecha);
  const redNecesaria = estimarRedNecesaria(proyAnio.brecha);

  const stats = [
    {
      label: "Clientes Energía",
      sublabel: "2025 (acumulado)",
      value: ultimo.acum_energia.toLocaleString(),
      color: "#00843D",
      icon: "⚡",
    },
    {
      label: "Clientes Acueducto",
      sublabel: "2025 (acumulado)",
      value: ultimo.acum_acueducto.toLocaleString(),
      color: "#00b4d8",
      icon: "💧",
    },
    {
      label: "Brecha Actual",
      sublabel: "Sin servicio A&A",
      value: ultimo.brecha.toLocaleString(),
      color: "#e63946",
      icon: "📊",
    },
    {
      label: `Brecha ${yearSeleccionado}`,
      sublabel: `Modelo ${modelo}`,
      value: proyAnio.brecha.toLocaleString(),
      color: "#f77f00",
      icon: "📈",
    },
    {
      label: "Tasa Crec. Energía",
      sublabel: "Promedio anual 2016-2025",
      value: tasaE.toFixed(1) + "%",
      color: "#00843D",
      icon: "📶",
    },
    {
      label: "Tasa Crec. Acueducto",
      sublabel: "Promedio anual 2016-2025",
      value: tasaA.toFixed(1) + "%",
      color: "#00b4d8",
      icon: "📶",
    },
    {
      label: "Demanda Hídrica Brecha",
      sublabel: `${yearSeleccionado} (${modelo})`,
      value: demandaBrechaProyectada.toFixed(0) + " L/s",
      color: "#457b9d",
      icon: "🚰",
    },
    {
      label: "Red A&A Necesaria",
      sublabel: `Estimado ${yearSeleccionado}`,
      value: redNecesaria.toFixed(0) + " km",
      color: "#a855f7",
      icon: "🔧",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map((s, i) => (
        <div
          key={i}
          className="bg-[#1e1e30] rounded-xl p-3 border border-white/5 hover:border-white/10 transition-all duration-300 animate-fade-in"
          style={{ animationDelay: `${i * 50}ms` }}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{s.label}</p>
              <p className="text-[9px] text-gray-600">{s.sublabel}</p>
            </div>
            <span className="text-lg">{s.icon}</span>
          </div>
          <p className="text-xl font-bold mt-1" style={{ color: s.color }}>
            {s.value}
          </p>
        </div>
      ))}
    </div>
  );
}
