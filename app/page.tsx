"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import StatsPanel from "./components/StatsPanel";
import { GraficoEvolucion, GraficoBrechas, GraficoNuevosClientes, GraficoProspectivaComparativa, GraficoDemandaHidrica } from "./components/Charts";
import ProspectivaTimeline from "./components/ProspectivaTimeline";
import DataTable from "./components/DataTable";
import OpenBuildingsInfo from "./components/OpenBuildingsInfo";
import type { ModeloProyeccion } from "./lib/data";

const MapView = dynamic(() => import("./components/MapView"), { ssr: false });

type Tab = "mapa" | "proyecciones" | "brechas" | "openbuildings" | "datos";

export default function Home() {
  const [tab, setTab] = useState<Tab>("mapa");
  const [modelo, setModelo] = useState<ModeloProyeccion>("logistico");
  const [yearHasta, setYearHasta] = useState(2035);
  const [yearMapa, setYearMapa] = useState(2025);
  const [mostrarOB, setMostrarOB] = useState(false);
  const [mostrarBrechas, setMostrarBrechas] = useState(true);
  const [mostrarExpansion, setMostrarExpansion] = useState(true);

  const tabs: { key: Tab; label: string }[] = [
    { key: "mapa", label: "Mapa Territorial" },
    { key: "proyecciones", label: "Proyecciones" },
    { key: "brechas", label: "Análisis Brechas" },
    { key: "openbuildings", label: "Open Buildings + IA" },
    { key: "datos", label: "Tabla de Datos" },
  ];

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-gray-200">
      {/* Header */}
      <header className="border-b border-white/5 bg-[#0f0f1a]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00843D] to-[#00b4d8] flex items-center justify-center text-white font-bold text-sm">
                EPM
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">
                  Prospectiva Territorial — Laderas
                </h1>
                <p className="text-[11px] text-gray-500">
                  Planeación Acueducto y Alcantarillado | Medellín, Bello, Itagüí
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Modelo selector */}
              <div className="flex items-center gap-2 bg-[#1e1e30] rounded-lg px-3 py-1.5 border border-white/5">
                <label className="text-[10px] text-gray-500 uppercase">Modelo:</label>
                <select
                  value={modelo}
                  onChange={(e) => setModelo(e.target.value as ModeloProyeccion)}
                  className="bg-transparent text-xs text-white focus:outline-none cursor-pointer"
                >
                  <option value="lineal" className="bg-[#1e1e30]">Lineal</option>
                  <option value="exponencial" className="bg-[#1e1e30]">Exponencial</option>
                  <option value="logistico" className="bg-[#1e1e30]">Logístico</option>
                  <option value="polinomial" className="bg-[#1e1e30]">Polinomial</option>
                </select>
              </div>

              {/* Year proyección */}
              <div className="flex items-center gap-2 bg-[#1e1e30] rounded-lg px-3 py-1.5 border border-white/5">
                <label className="text-[10px] text-gray-500 uppercase">Hasta:</label>
                <select
                  value={yearHasta}
                  onChange={(e) => setYearHasta(parseInt(e.target.value))}
                  className="bg-transparent text-xs text-white focus:outline-none cursor-pointer"
                >
                  {[2030, 2035, 2040, 2045, 2050].map((y) => (
                    <option key={y} value={y} className="bg-[#1e1e30]">{y}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-3 -mb-[1px]">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`px-4 py-2 text-xs font-medium rounded-t-lg transition-all ${
                  tab === t.key
                    ? "bg-[#1e1e30] text-cyan-400 border border-white/10 border-b-[#1e1e30]"
                    : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-4 py-4 space-y-4">
        {/* Stats */}
        <StatsPanel modelo={modelo} yearSeleccionado={yearMapa} />

        {/* Content by tab */}
        {tab === "mapa" && (
          <div className="grid lg:grid-cols-[1fr_340px] gap-4 animate-fade-in">
            <div className="bg-[#1e1e30] rounded-xl border border-white/5 overflow-hidden" style={{ height: "65vh" }}>
              {/* Map controls */}
              <div className="flex items-center gap-3 px-4 py-2 border-b border-white/5 bg-[#16162a]">
                <label className="flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mostrarExpansion}
                    onChange={(e) => setMostrarExpansion(e.target.checked)}
                    className="accent-cyan-500"
                  />
                  <span className="text-gray-400">Zonas expansión</span>
                </label>
                <label className="flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mostrarBrechas}
                    onChange={(e) => setMostrarBrechas(e.target.checked)}
                    className="accent-cyan-500"
                  />
                  <span className="text-gray-400">Brechas E/A&A</span>
                </label>
                <label className="flex items-center gap-1.5 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mostrarOB}
                    onChange={(e) => setMostrarOB(e.target.checked)}
                    className="accent-cyan-500"
                  />
                  <span className="text-gray-400">Open Buildings</span>
                </label>
              </div>
              <MapView
                yearSeleccionado={yearMapa}
                mostrarOpenBuildings={mostrarOB}
                mostrarBrechas={mostrarBrechas}
                mostrarExpansion={mostrarExpansion}
              />
            </div>
            <div className="space-y-4">
              <ProspectivaTimeline yearSeleccionado={yearMapa} onYearChange={setYearMapa} />

              {/* Mini resumen */}
              <div className="bg-[#1e1e30] rounded-xl p-4 border border-white/5">
                <h3 className="text-sm font-semibold text-white mb-2">Resumen Ejecutivo</h3>
                <div className="text-xs text-gray-400 space-y-2">
                  <p>
                    La brecha entre clientes de energía y acueducto en el perímetro urbano ha crecido de{" "}
                    <strong className="text-[#e63946]">39,941</strong> en 2015 a{" "}
                    <strong className="text-[#e63946]">74,012</strong> en 2025 — un incremento del{" "}
                    <strong className="text-white">85%</strong> en 10 años.
                  </p>
                  <p>
                    Esta brecha representa hogares que tienen servicio eléctrico pero carecen de
                    infraestructura de acueducto y alcantarillado, siendo un indicador directo del
                    crecimiento informal en laderas.
                  </p>
                  <p>
                    Las zonas de mayor crecimiento se concentran en los sectores <strong className="text-[#f77f00]">nororiental</strong>{" "}
                    (Granizal, Popular) y <strong className="text-[#f77f00]">suroriental</strong> (Altos de la Torre) de Medellín, así como
                    en la zona norte de <strong className="text-[#f77f00]">Bello</strong> (Nueva Jerusalén, Paraísos).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "proyecciones" && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-[#1e1e30] rounded-xl p-5 border border-white/5">
              <h2 className="text-sm font-bold text-white mb-1">
                Evolución y Proyección de Clientes — Modelo {modelo.charAt(0).toUpperCase() + modelo.slice(1)}
              </h2>
              <p className="text-xs text-gray-500 mb-4">
                Datos reales 2015-2025 + proyección hasta {yearHasta}. La línea punteada vertical marca el presente.
              </p>
              <GraficoEvolucion modelo={modelo} yearHasta={yearHasta} />
            </div>

            <div className="grid lg:grid-cols-2 gap-4">
              <div className="bg-[#1e1e30] rounded-xl p-5 border border-white/5">
                <h3 className="text-sm font-bold text-white mb-1">Comparativa de Modelos — Proyección de Brecha</h3>
                <p className="text-xs text-gray-500 mb-4">
                  Cada modelo genera una trayectoria diferente. El modelo activo se muestra en línea continua.
                </p>
                <GraficoProspectivaComparativa modelo={modelo} yearHasta={yearHasta} />
              </div>

              <div className="bg-[#1e1e30] rounded-xl p-5 border border-white/5">
                <h3 className="text-sm font-bold text-white mb-1">Demanda Hídrica Proyectada</h3>
                <p className="text-xs text-gray-500 mb-4">
                  Estimación basada en dotación 150 L/persona/día y 3.2 personas/hogar.
                </p>
                <GraficoDemandaHidrica modelo={modelo} yearHasta={yearHasta} />
              </div>
            </div>

            <div className="bg-gradient-to-r from-[#1e1e30] to-[#1a1a2e] rounded-xl p-5 border border-cyan-500/20">
              <h3 className="text-sm font-bold text-cyan-400 mb-2">Interpretación de modelos</h3>
              <div className="grid sm:grid-cols-4 gap-3 text-xs text-gray-400">
                <div className="bg-white/5 rounded-lg p-3">
                  <p className="font-semibold text-[#00b4d8] mb-1">Lineal</p>
                  <p>Asume crecimiento constante. Útil a corto plazo (2-5 años). Puede subestimar aceleración.</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <p className="font-semibold text-[#e63946] mb-1">Exponencial</p>
                  <p>Captura aceleración. Tiende a sobreestimar a largo plazo. Escenario pesimista.</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <p className="font-semibold text-[#ffd166] mb-1">Logístico</p>
                  <p>Incluye capacidad de carga (saturación). Más realista a largo plazo. Recomendado para planificación.</p>
                </div>
                <div className="bg-white/5 rounded-lg p-3">
                  <p className="font-semibold text-[#a855f7] mb-1">Polinomial</p>
                  <p>Se ajusta a la curvatura de los datos. Buen balance. Puede ser inestable en horizontes muy largos.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "brechas" && (
          <div className="space-y-4 animate-fade-in">
            <div className="grid lg:grid-cols-2 gap-4">
              <div className="bg-[#1e1e30] rounded-xl p-5 border border-white/5">
                <h3 className="text-sm font-bold text-white mb-1">Brecha Energía vs. Acueducto</h3>
                <p className="text-xs text-gray-500 mb-4">
                  La brecha absoluta y porcentual entre clientes con energía y clientes con acueducto.
                </p>
                <GraficoBrechas />
              </div>

              <div className="bg-[#1e1e30] rounded-xl p-5 border border-white/5">
                <h3 className="text-sm font-bold text-white mb-1">Nuevos Clientes por Año</h3>
                <p className="text-xs text-gray-500 mb-4">
                  Comparación del ritmo de incorporación de nuevos clientes por servicio.
                </p>
                <GraficoNuevosClientes />
              </div>
            </div>

            <div className="bg-[#1e1e30] rounded-xl p-5 border border-white/5">
              <h3 className="text-sm font-bold text-white mb-3">Hallazgos Clave del Análisis de Brechas</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-[#e63946]/10 to-transparent rounded-lg p-4 border border-[#e63946]/20">
                  <p className="text-2xl font-bold text-[#e63946]">74,012</p>
                  <p className="text-xs text-gray-400 mt-1">Clientes con energía sin acueducto (2025)</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Cada uno representa un hogar que requiere infraestructura de A&A.
                    A 3.2 personas/hogar = <strong className="text-white">~237,000 personas</strong> sin servicio.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-[#f77f00]/10 to-transparent rounded-lg p-4 border border-[#f77f00]/20">
                  <p className="text-2xl font-bold text-[#f77f00]">+3,400/año</p>
                  <p className="text-xs text-gray-400 mt-1">Crecimiento promedio de la brecha (2016-2025)</p>
                  <p className="text-xs text-gray-500 mt-2">
                    La brecha crece porque la tasa de nuevos clientes de energía
                    (~8,100/año) supera consistentemente a la de acueducto (~4,700/año).
                  </p>
                </div>
                <div className="bg-gradient-to-br from-[#00b4d8]/10 to-transparent rounded-lg p-4 border border-[#00b4d8]/20">
                  <p className="text-2xl font-bold text-[#00b4d8]">37.5%</p>
                  <p className="text-xs text-gray-400 mt-1">Porcentaje de brecha sobre energía total</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Más de 1 de cada 3 clientes de energía en el perímetro urbano
                    carece de servicio de acueducto. La tendencia es creciente.
                  </p>
                </div>
              </div>
            </div>

            {/* Implicaciones para infraestructura */}
            <div className="bg-[#1e1e30] rounded-xl p-5 border border-white/5">
              <h3 className="text-sm font-bold text-white mb-3">Implicaciones para Infraestructura</h3>
              <div className="grid sm:grid-cols-2 gap-4 text-xs text-gray-400">
                <div className="space-y-2">
                  <p className="font-semibold text-white text-sm">Acueducto</p>
                  <ul className="space-y-1.5">
                    <li className="flex gap-2">
                      <span className="text-cyan-400 shrink-0">&#9654;</span>
                      Demanda insatisfecha actual: ~128 L/s (74,012 hogares x 3.2 pers x 150 L/d)
                    </li>
                    <li className="flex gap-2">
                      <span className="text-cyan-400 shrink-0">&#9654;</span>
                      Red de distribución necesaria: ~925 km (estimado a densidad de 80 clientes/km)
                    </li>
                    <li className="flex gap-2">
                      <span className="text-cyan-400 shrink-0">&#9654;</span>
                      Dificultad: alta pendiente, acceso limitado, presiones de servicio insuficientes
                    </li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-white text-sm">Alcantarillado</p>
                  <ul className="space-y-1.5">
                    <li className="flex gap-2">
                      <span className="text-cyan-400 shrink-0">&#9654;</span>
                      Caudal de aguas residuales: ~102 L/s (factor retorno 0.8)
                    </li>
                    <li className="flex gap-2">
                      <span className="text-cyan-400 shrink-0">&#9654;</span>
                      Impacto ambiental: vertimientos directos a quebradas afluentes del río Medellín
                    </li>
                    <li className="flex gap-2">
                      <span className="text-cyan-400 shrink-0">&#9654;</span>
                      Riesgo geotécnico: infiltración de aguas servidas en suelos inestables
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "openbuildings" && (
          <div className="animate-fade-in">
            <OpenBuildingsInfo />
          </div>
        )}

        {tab === "datos" && (
          <div className="bg-[#1e1e30] rounded-xl p-5 border border-white/5 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-white">Tabla de Datos — Modelo {modelo}</h3>
                <p className="text-xs text-gray-500">Histórico + Proyección hasta {yearHasta}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] bg-green-500/20 text-green-400">Real</span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-cyan-500/20 text-cyan-400">Proyectado</span>
              </div>
            </div>
            <DataTable modelo={modelo} yearHasta={yearHasta} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-8">
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center justify-between text-[10px] text-gray-600">
          <span>EPM — Planeación Acueducto y Alcantarillado | Herramienta de análisis prospectivo</span>
          <span>Datos: Base clientes EPM perímetro urbano | Prospectiva: Área Metropolitana del Valle de Aburrá</span>
        </div>
      </footer>
    </div>
  );
}
