"use client";

export default function OpenBuildingsInfo() {
  return (
    <div className="bg-[#1e1e30] rounded-xl p-5 border border-white/5 space-y-4">
      <h3 className="text-base font-bold text-white flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" />
        Google Open Buildings + IA para Prospectiva Territorial
      </h3>

      <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg p-4 border border-cyan-500/20">
        <p className="text-sm text-gray-300 leading-relaxed">
          <strong className="text-white">Respuesta al planteamiento:</strong> Sí, con las herramientas actuales de IA se puede
          realizar y mejorar la prospectiva territorial del Área Metropolitana. A continuación se describen las herramientas
          y el flujo de trabajo propuesto.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-cyan-400">1. Detección de edificaciones (Open Buildings v3)</h4>
          <div className="bg-white/5 rounded-lg p-3 text-xs text-gray-300 space-y-2">
            <p>Google Open Buildings V3 usa modelos de deep learning entrenados con imágenes satelitales de 50cm para detectar automáticamente huellas de edificaciones.</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Cobertura: Colombia completa, actualización periódica</li>
              <li>Resolución: edificaciones individuales con polígono y confianza</li>
              <li>Acceso: GeoParquet gratuito vía Google Cloud / sites.research.google</li>
              <li><strong className="text-white">Aplicación EPM:</strong> Comparar huellas 2020 vs 2025 para detectar nuevas construcciones en laderas</li>
            </ul>
          </div>

          <h4 className="text-sm font-semibold text-cyan-400">2. Análisis multitemporal satelital</h4>
          <div className="bg-white/5 rounded-lg p-3 text-xs text-gray-300 space-y-2">
            <p>Usando Google Earth Engine o Sentinel Hub se puede automatizar:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Clasificación de uso del suelo (urbano/no-urbano) cada 5 años</li>
              <li>Detección de cambios con NDVI y NDBI</li>
              <li>Series temporales Sentinel-2 (10m) desde 2017</li>
              <li>Landsat (30m) para retrospectiva hasta 2000</li>
            </ul>
          </div>

          <h4 className="text-sm font-semibold text-cyan-400">3. Modelos predictivos con IA</h4>
          <div className="bg-white/5 rounded-lg p-3 text-xs text-gray-300 space-y-2">
            <p>Modelos de Machine Learning para proyectar expansión:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li><strong className="text-white">Autómatas celulares + Markov:</strong> Simulan transición de uso del suelo</li>
              <li><strong className="text-white">SLEUTH/FUTURES:</strong> Modelos calibrados de crecimiento urbano</li>
              <li><strong className="text-white">Deep Learning (U-Net/SAM):</strong> Segmentación semántica de construcciones nuevas</li>
              <li><strong className="text-white">Series temporales (Prophet/LSTM):</strong> Proyección de clientes EPM</li>
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-[#f77f00]">Flujo de trabajo propuesto</h4>
          <div className="space-y-2">
            {[
              { paso: "1", titulo: "Línea base", desc: "Descargar huellas Open Buildings 2020-2025 para el Valle de Aburrá. Cruzar con perímetro urbano y base de clientes EPM." },
              { paso: "2", titulo: "Análisis de cambio", desc: "Cuantificar nuevas edificaciones por zona/ladera. Identificar velocidad de crecimiento por sector." },
              { paso: "3", titulo: "Correlación con clientes", desc: "Vincular nuevas edificaciones detectadas con nuevas matrículas de energía. Validar la brecha como proxy de informalidad." },
              { paso: "4", titulo: "Modelo predictivo", desc: "Entrenar modelo CA-Markov con datos históricos para proyectar expansión al 2030-2040. Variables: pendiente, distancia a vías, densidad actual." },
              { paso: "5", titulo: "Dimensionamiento", desc: "Traducir proyección de nuevos usuarios a demanda hídrica, longitud de red, y costos de infraestructura para el caso de negocio." },
            ].map((p) => (
              <div key={p.paso} className="flex gap-3 bg-white/5 rounded-lg p-3">
                <div className="w-7 h-7 rounded-full bg-[#f77f00]/20 flex items-center justify-center text-[#f77f00] font-bold text-sm shrink-0">
                  {p.paso}
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">{p.titulo}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <h4 className="text-sm font-semibold text-[#a855f7] mt-3">Ventajas vs. método tradicional</h4>
          <div className="bg-white/5 rounded-lg p-3 text-xs text-gray-300">
            <div className="grid grid-cols-2 gap-2">
              <div className="text-center p-2 bg-white/5 rounded">
                <p className="text-gray-500 text-[10px]">Frecuencia</p>
                <p className="text-white font-semibold">Continua</p>
                <p className="text-[10px] text-gray-500">vs. cada 5-10 años</p>
              </div>
              <div className="text-center p-2 bg-white/5 rounded">
                <p className="text-gray-500 text-[10px]">Resolución</p>
                <p className="text-white font-semibold">Edificación</p>
                <p className="text-[10px] text-gray-500">vs. manzana/sector</p>
              </div>
              <div className="text-center p-2 bg-white/5 rounded">
                <p className="text-gray-500 text-[10px]">Cobertura</p>
                <p className="text-white font-semibold">100% laderas</p>
                <p className="text-[10px] text-gray-500">vs. muestreo parcial</p>
              </div>
              <div className="text-center p-2 bg-white/5 rounded">
                <p className="text-gray-500 text-[10px]">Costo</p>
                <p className="text-white font-semibold">Gratuito*</p>
                <p className="text-[10px] text-gray-500">vs. levantamiento campo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
