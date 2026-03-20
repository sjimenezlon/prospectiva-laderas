"use client";

import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ReferenceLine, ComposedChart,
} from "recharts";
import { clientData, generarProyecciones, type ModeloProyeccion } from "../lib/data";

interface ChartsProps {
  modelo: ModeloProyeccion;
  yearHasta: number;
}

const formatNum = (n: number) => {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(0) + "K";
  return n.toString();
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1e1e30] border border-white/10 rounded-lg p-3 shadow-xl text-xs">
      <p className="text-white font-semibold mb-1">Año {label}</p>
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }} className="flex justify-between gap-4">
          <span>{p.name}:</span>
          <span className="font-mono font-semibold">{p.value?.toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
};

export function GraficoEvolucion({ modelo, yearHasta }: ChartsProps) {
  const datos = generarProyecciones(modelo, yearHasta);

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={datos} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
          <XAxis dataKey="year" tick={{ fill: "#888", fontSize: 11 }} />
          <YAxis tick={{ fill: "#888", fontSize: 11 }} tickFormatter={formatNum} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <ReferenceLine x={2025} stroke="#ffffff30" strokeDasharray="4 4" label={{ value: "Hoy", fill: "#888", fontSize: 10 }} />

          <Area
            type="monotone"
            dataKey="energia"
            name="Clientes Energía"
            fill="#00843D20"
            stroke="#00843D"
            strokeWidth={2}
            dot={false}
            strokeDasharray="0"
          />
          <Area
            type="monotone"
            dataKey="acueducto"
            name="Clientes Acueducto"
            fill="#00b4d820"
            stroke="#00b4d8"
            strokeWidth={2}
            dot={false}
          />
          <Area
            type="monotone"
            dataKey="brecha"
            name="Brecha (sin A&A)"
            fill="#e6394620"
            stroke="#e63946"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export function GraficoBrechas() {
  const data = clientData.filter(d => d.year >= 2015).map(d => ({
    year: d.year,
    brecha: d.brecha,
    brecha_pct: d.brecha_pct,
    nuevos_energia: d.nuevos_energia,
    nuevos_acueducto: d.nuevos_acueducto,
  }));

  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
          <XAxis dataKey="year" tick={{ fill: "#888", fontSize: 11 }} />
          <YAxis yAxisId="left" tick={{ fill: "#888", fontSize: 11 }} tickFormatter={formatNum} />
          <YAxis yAxisId="right" orientation="right" tick={{ fill: "#888", fontSize: 11 }} tickFormatter={(v) => v + "%"} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar yAxisId="left" dataKey="brecha" name="Brecha Absoluta" fill="#e6394660" stroke="#e63946" />
          <Line yAxisId="right" type="monotone" dataKey="brecha_pct" name="Brecha %" stroke="#ffd166" strokeWidth={2} dot={{ r: 3 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export function GraficoNuevosClientes() {
  const data = clientData.filter(d => d.year >= 2015).map(d => ({
    year: d.year,
    energia: d.nuevos_energia,
    acueducto: d.nuevos_acueducto,
    diferencia: d.nuevos_energia - d.nuevos_acueducto,
  }));

  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
          <XAxis dataKey="year" tick={{ fill: "#888", fontSize: 11 }} />
          <YAxis tick={{ fill: "#888", fontSize: 11 }} tickFormatter={formatNum} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="energia" name="Nuevos Energía" fill="#00843D" radius={[4, 4, 0, 0]} />
          <Bar dataKey="acueducto" name="Nuevos Acueducto" fill="#00b4d8" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function GraficoProspectivaComparativa({ modelo, yearHasta }: ChartsProps) {
  const modelos: ModeloProyeccion[] = ["lineal", "exponencial", "logistico", "polinomial"];
  const colores = { lineal: "#00b4d8", exponencial: "#e63946", logistico: "#ffd166", polinomial: "#a855f7" };

  // Combinar proyecciones de todos los modelos
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const allData: Record<number, any> = {};

  modelos.forEach((m) => {
    const proy = generarProyecciones(m, yearHasta);
    proy.forEach((p) => {
      if (!allData[p.year]) allData[p.year] = { year: p.year };
      allData[p.year][`energia_${m}`] = p.energia;
      allData[p.year][`brecha_${m}`] = p.brecha;
    });
  });

  const data = Object.values(allData).sort((a, b) => a.year - b.year);

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
          <XAxis dataKey="year" tick={{ fill: "#888", fontSize: 11 }} />
          <YAxis tick={{ fill: "#888", fontSize: 11 }} tickFormatter={formatNum} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <ReferenceLine x={2025} stroke="#ffffff30" strokeDasharray="4 4" />
          {modelos.map((m) => (
            <Line
              key={m}
              type="monotone"
              dataKey={`brecha_${m}`}
              name={`Brecha ${m.charAt(0).toUpperCase() + m.slice(1)}`}
              stroke={colores[m]}
              strokeWidth={2}
              dot={false}
              strokeDasharray={m === modelo ? "0" : "5 3"}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function GraficoDemandaHidrica({ modelo, yearHasta }: ChartsProps) {
  const datos = generarProyecciones(modelo, yearHasta).map((p) => ({
    ...p,
    demanda_brecha_ls: parseFloat(((p.brecha * 3.2 * 150) / 86400).toFixed(1)),
    demanda_total_ls: parseFloat(((p.acueducto * 3.2 * 150) / 86400).toFixed(1)),
  }));

  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={datos} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
          <XAxis dataKey="year" tick={{ fill: "#888", fontSize: 11 }} />
          <YAxis tick={{ fill: "#888", fontSize: 11 }} unit=" L/s" />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <ReferenceLine x={2025} stroke="#ffffff30" strokeDasharray="4 4" />
          <Area type="monotone" dataKey="demanda_total_ls" name="Demanda actual (L/s)" fill="#00b4d820" stroke="#00b4d8" strokeWidth={2} />
          <Area type="monotone" dataKey="demanda_brecha_ls" name="Demanda sin servicio (L/s)" fill="#e6394630" stroke="#e63946" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
