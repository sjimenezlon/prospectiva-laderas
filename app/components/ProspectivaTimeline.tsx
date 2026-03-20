"use client";

import { prospectiva_AMVA } from "../lib/data";

interface Props {
  yearSeleccionado: number;
  onYearChange: (year: number) => void;
}

export default function ProspectivaTimeline({ yearSeleccionado, onYearChange }: Props) {
  return (
    <div className="bg-[#1e1e30] rounded-xl p-4 border border-white/5">
      <h3 className="text-sm font-semibold text-white mb-3">
        Prospectiva Territorial AMVA - Expansión Urbana
      </h3>

      {/* Slider */}
      <div className="mb-4">
        <input
          type="range"
          min={2020}
          max={2040}
          step={1}
          value={yearSeleccionado}
          onChange={(e) => onYearChange(parseInt(e.target.value))}
          className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
        />
        <div className="flex justify-between text-[10px] text-gray-500 mt-1">
          <span>2020</span>
          <span>2025</span>
          <span>2030</span>
          <span>2035</span>
          <span>2040</span>
        </div>
      </div>

      {/* Timeline items */}
      <div className="space-y-2">
        {prospectiva_AMVA.map((p, i) => {
          const isActive = yearSeleccionado >= p.year;
          const isCurrent = yearSeleccionado >= p.year && (i === prospectiva_AMVA.length - 1 || yearSeleccionado < prospectiva_AMVA[i + 1].year);

          return (
            <div
              key={p.year}
              className={`flex gap-3 items-start p-2 rounded-lg transition-all duration-300 cursor-pointer
                ${isCurrent ? "bg-cyan-500/10 border border-cyan-500/30" : "hover:bg-white/5"}
                ${!isActive ? "opacity-40" : ""}
              `}
              onClick={() => onYearChange(p.year)}
            >
              <div className="flex flex-col items-center">
                <div
                  className={`w-3 h-3 rounded-full border-2 transition-all ${
                    isCurrent
                      ? "bg-cyan-400 border-cyan-400 shadow-[0_0_8px_rgba(0,180,216,0.5)]"
                      : isActive
                      ? "bg-white/30 border-white/50"
                      : "border-gray-600"
                  }`}
                />
                {i < prospectiva_AMVA.length - 1 && (
                  <div className={`w-0.5 h-6 ${isActive ? "bg-white/20" : "bg-gray-700"}`} />
                )}
              </div>
              <div className="flex-1 -mt-0.5">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold ${isCurrent ? "text-cyan-400" : "text-gray-300"}`}>
                    {p.year}
                  </span>
                  <div className="flex-1 h-1.5 bg-gray-700/50 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${p.expansion_pct}%`,
                        background: `linear-gradient(90deg, #00843D, ${p.expansion_pct > 50 ? "#e63946" : "#f77f00"})`,
                      }}
                    />
                  </div>
                  <span className="text-[10px] text-gray-400 w-8 text-right">
                    {p.expansion_pct}%
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 mt-0.5 leading-tight">{p.descripcion}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 p-2 bg-white/5 rounded-lg">
        <p className="text-[10px] text-gray-400">
          <strong className="text-gray-300">Año seleccionado: {yearSeleccionado}</strong> — Expansión estimada:{" "}
          {Math.round(
            (yearSeleccionado - 2020) * (75 / 20)
          ).toFixed(0)}
          % del potencial de laderas ocupado
        </p>
      </div>
    </div>
  );
}
