// ============================================================
// Datos base del análisis EPM - Clientes perímetro urbano
// Municipios: Medellín, Bello, Itagüí
// ============================================================

export interface YearData {
  year: number;
  nuevos_total: number;
  nuevos_energia: number;
  acum_energia: number;
  pct_energia: number;
  nuevos_acueducto: number;
  acum_acueducto: number;
  pct_acueducto: number;
  brecha: number; // energía - acueducto acumulado
  brecha_pct: number;
}

// Datos reales del PPTX (perímetro urbano Medellín, Bello, Itagüí)
export const clientData: YearData[] = [
  { year: 1900, nuevos_total: 15403, nuevos_energia: 14396, acum_energia: 14396, pct_energia: 7.3, nuevos_acueducto: 7050, acum_acueducto: 7050, pct_acueducto: 5.7, brecha: 7346, brecha_pct: 51.0 },
  { year: 2000, nuevos_total: 30833, nuevos_energia: 25130, acum_energia: 39526, pct_energia: 12.7, nuevos_acueducto: 30638, acum_acueducto: 37688, pct_acueducto: 24.9, brecha: 1838, brecha_pct: 4.6 },
  { year: 2010, nuevos_total: 39447, nuevos_energia: 38503, acum_energia: 78029, pct_energia: 19.5, nuevos_acueducto: 24232, acum_acueducto: 61920, pct_acueducto: 19.7, brecha: 16109, brecha_pct: 20.6 },
  { year: 2015, nuevos_total: 34382, nuevos_energia: 37762, acum_energia: 115791, pct_energia: 19.2, nuevos_acueducto: 13930, acum_acueducto: 75850, pct_acueducto: 11.3, brecha: 39941, brecha_pct: 34.5 },
  { year: 2016, nuevos_total: 7912, nuevos_energia: 7358, acum_energia: 123149, pct_energia: 3.7, nuevos_acueducto: 6055, acum_acueducto: 81905, pct_acueducto: 4.9, brecha: 41244, brecha_pct: 33.5 },
  { year: 2017, nuevos_total: 6880, nuevos_energia: 7619, acum_energia: 130768, pct_energia: 3.9, nuevos_acueducto: 4438, acum_acueducto: 86343, pct_acueducto: 3.6, brecha: 44425, brecha_pct: 34.0 },
  { year: 2018, nuevos_total: 5554, nuevos_energia: 5504, acum_energia: 136272, pct_energia: 2.8, nuevos_acueducto: 4127, acum_acueducto: 90470, pct_acueducto: 3.4, brecha: 45802, brecha_pct: 33.6 },
  { year: 2019, nuevos_total: 6934, nuevos_energia: 6787, acum_energia: 143059, pct_energia: 3.4, nuevos_acueducto: 5477, acum_acueducto: 95947, pct_acueducto: 4.4, brecha: 47112, brecha_pct: 32.9 },
  { year: 2020, nuevos_total: 8486, nuevos_energia: 8585, acum_energia: 151644, pct_energia: 4.4, nuevos_acueducto: 3366, acum_acueducto: 99313, pct_acueducto: 2.7, brecha: 52331, brecha_pct: 34.5 },
  { year: 2021, nuevos_total: 10453, nuevos_energia: 9853, acum_energia: 161497, pct_energia: 5.0, nuevos_acueducto: 4476, acum_acueducto: 103789, pct_acueducto: 3.6, brecha: 57708, brecha_pct: 35.7 },
  { year: 2022, nuevos_total: 9634, nuevos_energia: 9107, acum_energia: 170604, pct_energia: 4.6, nuevos_acueducto: 5340, acum_acueducto: 109129, pct_acueducto: 4.3, brecha: 61475, brecha_pct: 36.0 },
  { year: 2023, nuevos_total: 9020, nuevos_energia: 9676, acum_energia: 180280, pct_energia: 4.9, nuevos_acueducto: 4756, acum_acueducto: 113885, pct_acueducto: 3.9, brecha: 66395, brecha_pct: 36.8 },
  { year: 2024, nuevos_total: 9080, nuevos_energia: 8760, acum_energia: 189040, pct_energia: 4.4, nuevos_acueducto: 4530, acum_acueducto: 118415, pct_acueducto: 3.7, brecha: 70625, brecha_pct: 37.4 },
  { year: 2025, nuevos_total: 7946, nuevos_energia: 8086, acum_energia: 197126, pct_energia: 4.1, nuevos_acueducto: 4699, acum_acueducto: 123114, pct_acueducto: 3.8, brecha: 74012, brecha_pct: 37.5 },
];

// Datos recientes (2016-2025) para proyecciones
export const recentData = clientData.filter(d => d.year >= 2016);

// Asentamientos informales principales
export interface Asentamiento {
  name: string;
  lat: number;
  lng: number;
  municipio: string;
  descripcion: string;
  estimado_viviendas: string;
  riesgo: 'alto' | 'medio' | 'critico';
}

export const asentamientos: Asentamiento[] = [
  {
    name: "Nueva Jerusalén",
    lat: 6.3050,
    lng: -75.5480,
    municipio: "Bello",
    descripcion: "Asentamiento en ladera nororiental, crecimiento acelerado desde 2018. Zona con alta pendiente y difícil acceso para infraestructura.",
    estimado_viviendas: "~2,500",
    riesgo: "critico"
  },
  {
    name: "Paraísos",
    lat: 6.3110,
    lng: -75.5620,
    municipio: "Bello",
    descripcion: "Sector con expansión continua hacia la cima. Presencia de energía sin cobertura de acueducto ni alcantarillado.",
    estimado_viviendas: "~1,800",
    riesgo: "alto"
  },
  {
    name: "Granizal",
    lat: 6.3200,
    lng: -75.5250,
    municipio: "Bello",
    descripcion: "Uno de los asentamientos informales más grandes del Valle de Aburrá. Población desplazada y migrante.",
    estimado_viviendas: "~5,000",
    riesgo: "critico"
  },
  {
    name: "El Pacífico - Altos de la Torre",
    lat: 6.2180,
    lng: -75.5350,
    municipio: "Medellín",
    descripcion: "Ladera suroriental. Crecimiento sostenido, condiciones de riesgo geotécnico.",
    estimado_viviendas: "~3,200",
    riesgo: "critico"
  },
  {
    name: "Llanaditas Alto",
    lat: 6.2280,
    lng: -75.5280,
    municipio: "Medellín",
    descripcion: "Expansión hacia la parte alta de la comuna 8. Brechas significativas en cobertura A&A.",
    estimado_viviendas: "~2,000",
    riesgo: "alto"
  },
  {
    name: "La Honda - La Cruz",
    lat: 6.2720,
    lng: -75.5320,
    municipio: "Medellín",
    descripcion: "Ladera nororiental. Crecimiento vinculado a desplazamiento forzado y migración.",
    estimado_viviendas: "~2,800",
    riesgo: "alto"
  },
  {
    name: "Pan de Azúcar",
    lat: 6.2900,
    lng: -75.5750,
    municipio: "Medellín",
    descripcion: "Ladera noroccidental. Expansión reciente sobre terrenos con alta pendiente.",
    estimado_viviendas: "~1,500",
    riesgo: "medio"
  },
  {
    name: "El Pinar - Carpinelo",
    lat: 6.2850,
    lng: -75.5350,
    municipio: "Medellín",
    descripcion: "Comuna Popular. Alta densificación informal con brechas importantes.",
    estimado_viviendas: "~2,200",
    riesgo: "alto"
  },
  {
    name: "La Gabriela Alta",
    lat: 6.3350,
    lng: -75.5650,
    municipio: "Bello",
    descripcion: "Expansión en ladera occidental de Bello. Sin infraestructura de A&A planificada.",
    estimado_viviendas: "~900",
    riesgo: "medio"
  },
  {
    name: "Olivares - Ditaires Alto",
    lat: 6.1750,
    lng: -75.6050,
    municipio: "Itagüí",
    descripcion: "Zona sur con crecimiento informal en ladera. Menor escala pero crecimiento sostenido.",
    estimado_viviendas: "~700",
    riesgo: "medio"
  },
];

// Zonas de expansión para el mapa de calor (polígonos simplificados de laderas)
export const zonasExpansion = [
  { name: "Nororiental", center: [6.290, -75.530] as [number, number], radius: 2500, intensidad: 0.9 },
  { name: "Noroccidental", center: [6.295, -75.580] as [number, number], radius: 2000, intensidad: 0.6 },
  { name: "Centroriental", center: [6.240, -75.530] as [number, number], radius: 2200, intensidad: 0.8 },
  { name: "Suroriental", center: [6.210, -75.540] as [number, number], radius: 1800, intensidad: 0.7 },
  { name: "Suroccidental", center: [6.220, -75.610] as [number, number], radius: 1500, intensidad: 0.5 },
  { name: "Bello Norte", center: [6.330, -75.545] as [number, number], radius: 2800, intensidad: 0.85 },
];

// Datos quinquenales del Área Metropolitana (prospectiva)
export const prospectiva_AMVA = [
  { year: 2020, descripcion: "Ocupación concentrada en bordes urbanos establecidos", expansion_pct: 0 },
  { year: 2025, descripcion: "Consolidación de asentamientos en laderas bajas y medias", expansion_pct: 15 },
  { year: 2030, descripcion: "Expansión significativa hacia laderas altas, superando límites actuales", expansion_pct: 35 },
  { year: 2035, descripcion: "Consolidación de ocupación en laderas, presión sobre zonas de protección", expansion_pct: 55 },
  { year: 2040, descripcion: "Saturación de laderas accesibles, necesidad de servicios plena", expansion_pct: 75 },
];

// ============================================================
// Funciones de proyección
// ============================================================

export type ModeloProyeccion = 'lineal' | 'exponencial' | 'logistico' | 'polinomial';

export interface Proyeccion {
  year: number;
  energia: number;
  acueducto: number;
  brecha: number;
  tipo: 'historico' | 'proyectado';
}

// Regresión lineal simple
function linearRegression(data: [number, number][]): { slope: number; intercept: number; r2: number } {
  const n = data.length;
  let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
  for (const [x, y] of data) {
    sumX += x; sumY += y; sumXY += x * y; sumXX += x * x;
  }
  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  const yMean = sumY / n;
  let ssTot = 0, ssRes = 0;
  for (const [x, y] of data) {
    ssTot += (y - yMean) ** 2;
    ssRes += (y - (slope * x + intercept)) ** 2;
  }
  const r2 = 1 - ssRes / ssTot;
  return { slope, intercept, r2 };
}

// Regresión exponencial
function exponentialRegression(data: [number, number][]): { a: number; b: number; r2: number } {
  const logData: [number, number][] = data.map(([x, y]) => [x, Math.log(y)]);
  const { slope, intercept, r2 } = linearRegression(logData);
  return { a: Math.exp(intercept), b: slope, r2 };
}

// Modelo logístico (con capacidad de carga estimada)
function logisticProjection(data: [number, number][], K: number): (x: number) => number {
  const last = data[data.length - 1];
  const first = data[0];
  const r = Math.log((K / last[1] - 1) / (K / first[1] - 1)) / (first[0] - last[0]);
  const x0 = first[0] + Math.log(K / first[1] - 1) / r;
  return (x: number) => K / (1 + Math.exp(-r * (x - x0)));
}

export function generarProyecciones(
  modelo: ModeloProyeccion,
  yearHasta: number
): Proyeccion[] {
  const historico: Proyeccion[] = clientData
    .filter(d => d.year >= 2015)
    .map(d => ({
      year: d.year,
      energia: d.acum_energia,
      acueducto: d.acum_acueducto,
      brecha: d.brecha,
      tipo: 'historico' as const,
    }));

  const dataEnergia: [number, number][] = recentData.map(d => [d.year, d.acum_energia]);
  const dataAcueducto: [number, number][] = recentData.map(d => [d.year, d.acum_acueducto]);

  const proyectados: Proyeccion[] = [];

  if (modelo === 'lineal') {
    const regE = linearRegression(dataEnergia);
    const regA = linearRegression(dataAcueducto);
    for (let y = 2026; y <= yearHasta; y++) {
      const e = Math.round(regE.slope * y + regE.intercept);
      const a = Math.round(regA.slope * y + regA.intercept);
      proyectados.push({ year: y, energia: e, acueducto: a, brecha: e - a, tipo: 'proyectado' });
    }
  } else if (modelo === 'exponencial') {
    const regE = exponentialRegression(dataEnergia);
    const regA = exponentialRegression(dataAcueducto);
    for (let y = 2026; y <= yearHasta; y++) {
      const e = Math.round(regE.a * Math.exp(regE.b * y));
      const a = Math.round(regA.a * Math.exp(regA.b * y));
      proyectados.push({ year: y, energia: e, acueducto: a, brecha: e - a, tipo: 'proyectado' });
    }
  } else if (modelo === 'logistico') {
    const K_energia = 350000;
    const K_acueducto = 280000;
    const fnE = logisticProjection(dataEnergia, K_energia);
    const fnA = logisticProjection(dataAcueducto, K_acueducto);
    for (let y = 2026; y <= yearHasta; y++) {
      const e = Math.round(fnE(y));
      const a = Math.round(fnA(y));
      proyectados.push({ year: y, energia: e, acueducto: a, brecha: e - a, tipo: 'proyectado' });
    }
  } else {
    // Polinomial grado 2
    const n = dataEnergia.length;
    const baseYear = 2016;
    let sumX = 0, sumX2 = 0, sumX3 = 0, sumX4 = 0;
    let sumYe = 0, sumXYe = 0, sumX2Ye = 0;
    let sumYa = 0, sumXYa = 0, sumX2Ya = 0;
    for (let i = 0; i < n; i++) {
      const x = dataEnergia[i][0] - baseYear;
      const ye = dataEnergia[i][1];
      const ya = dataAcueducto[i][1];
      sumX += x; sumX2 += x*x; sumX3 += x*x*x; sumX4 += x*x*x*x;
      sumYe += ye; sumXYe += x*ye; sumX2Ye += x*x*ye;
      sumYa += ya; sumXYa += x*ya; sumX2Ya += x*x*ya;
    }
    // Solve normal equations for energy (simplified Cramer's)
    const solveQuad = (sY: number, sXY: number, sX2Y: number) => {
      const M = [
        [n, sumX, sumX2],
        [sumX, sumX2, sumX3],
        [sumX2, sumX3, sumX4],
      ];
      const det = M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1]) - M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0]) + M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
      const detA = sY*(M[1][1]*M[2][2]-M[1][2]*M[2][1]) - M[0][1]*(sXY*M[2][2]-M[1][2]*sX2Y) + M[0][2]*(sXY*M[2][1]-M[1][1]*sX2Y);
      const detB = M[0][0]*(sXY*M[2][2]-M[1][2]*sX2Y) - sY*(M[1][0]*M[2][2]-M[1][2]*M[2][0]) + M[0][2]*(M[1][0]*sX2Y-sXY*M[2][0]);
      const detC = M[0][0]*(M[1][1]*sX2Y-sXY*M[2][1]) - M[0][1]*(M[1][0]*sX2Y-sXY*M[2][0]) + sY*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
      return { a: detA/det, b: detB/det, c: detC/det };
    };
    const qE = solveQuad(sumYe, sumXYe, sumX2Ye);
    const qA = solveQuad(sumYa, sumXYa, sumX2Ya);
    for (let y = 2026; y <= yearHasta; y++) {
      const x = y - baseYear;
      const e = Math.round(qE.a + qE.b * x + qE.c * x * x);
      const a = Math.round(qA.a + qA.b * x + qA.c * x * x);
      proyectados.push({ year: y, energia: e, acueducto: a, brecha: e - a, tipo: 'proyectado' });
    }
  }

  return [...historico, ...proyectados];
}

// Calcular tasa de crecimiento promedio anual
export function tasaCrecimientoAnual(servicio: 'energia' | 'acueducto'): number {
  const tasas: number[] = [];
  for (let i = 1; i < recentData.length; i++) {
    const prev = servicio === 'energia' ? recentData[i-1].acum_energia : recentData[i-1].acum_acueducto;
    const curr = servicio === 'energia' ? recentData[i].acum_energia : recentData[i].acum_acueducto;
    tasas.push(((curr - prev) / prev) * 100);
  }
  return tasas.reduce((a, b) => a + b, 0) / tasas.length;
}

// Estimar demanda hídrica (L/s) basada en clientes
export function estimarDemandaHidrica(numClientes: number, dotacion_lpd: number = 150, personas_hogar: number = 3.2): number {
  return (numClientes * personas_hogar * dotacion_lpd) / 86400;
}

// Estimar longitud de red necesaria (km) - modelo simplificado
export function estimarRedNecesaria(numClientes: number, densidad_km: number = 80): number {
  return numClientes / densidad_km;
}
