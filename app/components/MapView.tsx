"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { asentamientos, zonasExpansion, type Asentamiento } from "../lib/data";

interface MapViewProps {
  yearSeleccionado: number;
  mostrarOpenBuildings: boolean;
  mostrarBrechas: boolean;
  mostrarExpansion: boolean;
}

const riesgoColor: Record<string, string> = {
  critico: "#e63946",
  alto: "#f77f00",
  medio: "#ffd166",
};

const riesgoIcon = (riesgo: string) => {
  const color = riesgoColor[riesgo] || "#ffd166";
  return L.divIcon({
    className: "",
    html: `<div style="
      width: 18px; height: 18px;
      background: ${color};
      border: 2px solid white;
      border-radius: 50%;
      box-shadow: 0 0 10px ${color}80;
    "></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
};

export default function MapView({ yearSeleccionado, mostrarOpenBuildings, mostrarBrechas, mostrarExpansion }: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<L.LayerGroup[]>([]);
  const [selectedAsentamiento, setSelectedAsentamiento] = useState<Asentamiento | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [6.265, -75.565],
      zoom: 12,
      zoomControl: true,
      attributionControl: false,
    });

    // Capa base oscura
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;

    // Marcadores de asentamientos
    const markersLayer = L.layerGroup().addTo(map);
    asentamientos.forEach((a) => {
      const marker = L.marker([a.lat, a.lng], { icon: riesgoIcon(a.riesgo) })
        .addTo(markersLayer);
      marker.bindPopup(`
        <div style="min-width:220px">
          <h3 style="color:${riesgoColor[a.riesgo]};margin:0 0 4px;font-size:14px;font-weight:bold">${a.name}</h3>
          <p style="margin:2px 0;font-size:11px;color:#aaa">${a.municipio} | Riesgo: ${a.riesgo.toUpperCase()}</p>
          <p style="margin:6px 0 4px;font-size:12px">${a.descripcion}</p>
          <p style="margin:2px 0;font-size:12px;color:#00b4d8">Viviendas estimadas: ${a.estimado_viviendas}</p>
        </div>
      `);
      marker.on("click", () => setSelectedAsentamiento(a));
    });

    // Perímetro urbano aproximado
    const perimetro = L.polygon([
      [6.335, -75.630], [6.345, -75.570], [6.340, -75.510],
      [6.310, -75.490], [6.280, -75.510], [6.250, -75.505],
      [6.220, -75.510], [6.195, -75.525], [6.170, -75.550],
      [6.165, -75.590], [6.175, -75.625], [6.200, -75.640],
      [6.240, -75.645], [6.280, -75.640], [6.310, -75.635],
    ], {
      color: "#00b4d8",
      weight: 2,
      dashArray: "8, 6",
      fillOpacity: 0.03,
      fillColor: "#00b4d8",
    }).addTo(map);
    perimetro.bindTooltip("Perímetro urbano (aprox.)", { permanent: false });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Actualizar capas según props
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Limpiar capas previas
    layersRef.current.forEach((l) => map.removeLayer(l));
    layersRef.current = [];

    // Zonas de expansión (heatmap simplificado con círculos)
    if (mostrarExpansion) {
      const expansionLayer = L.layerGroup().addTo(map);
      layersRef.current.push(expansionLayer);

      const yearFactor = Math.min((yearSeleccionado - 2020) / 20, 1);

      zonasExpansion.forEach((z) => {
        const adjustedRadius = z.radius * (0.5 + yearFactor * 0.8);
        const opacity = z.intensidad * (0.15 + yearFactor * 0.25);

        // Múltiples círculos concéntricos para efecto gradiente
        for (let i = 3; i >= 1; i--) {
          L.circle(z.center, {
            radius: adjustedRadius * (i / 3),
            color: "transparent",
            fillColor: i === 1 ? "#e63946" : i === 2 ? "#f77f00" : "#ffd166",
            fillOpacity: opacity / i,
            interactive: false,
          }).addTo(expansionLayer);
        }

        L.marker(z.center, {
          icon: L.divIcon({
            className: "",
            html: `<div style="
              background:rgba(0,0,0,0.7);padding:2px 6px;border-radius:4px;
              font-size:10px;color:#ffd166;white-space:nowrap;
              border:1px solid #ffd16640;
            ">${z.name}</div>`,
            iconAnchor: [30, -10],
          }),
        }).addTo(expansionLayer);
      });
    }

    // Capa de brechas (visualizar diferencia energía - acueducto)
    if (mostrarBrechas) {
      const brechaLayer = L.layerGroup().addTo(map);
      layersRef.current.push(brechaLayer);

      asentamientos.forEach((a) => {
        const brechaRadius = a.riesgo === "critico" ? 600 : a.riesgo === "alto" ? 450 : 300;

        // Círculo exterior = energía (verde)
        L.circle([a.lat, a.lng], {
          radius: brechaRadius,
          color: "#00843D",
          weight: 2,
          fillColor: "#00843D",
          fillOpacity: 0.15,
          interactive: false,
        }).addTo(brechaLayer);

        // Círculo interior = acueducto (azul, más pequeño = brecha)
        L.circle([a.lat, a.lng], {
          radius: brechaRadius * 0.55,
          color: "#00b4d8",
          weight: 2,
          fillColor: "#00b4d8",
          fillOpacity: 0.2,
          interactive: false,
        }).addTo(brechaLayer);
      });
    }

    // Capa Google Open Buildings
    if (mostrarOpenBuildings) {
      const obLayer = L.layerGroup().addTo(map);
      layersRef.current.push(obLayer);

      // Tile layer de Open Buildings v3 (Google)
      const obTiles = L.tileLayer(
        "https://tiles.openbuildingdata.org/v3/{z}/{x}/{y}.png",
        {
          maxZoom: 18,
          opacity: 0.7,
          attribution: "Google Open Buildings",
        }
      ).addTo(obLayer);

      // Fallback: mostrar nota si no carga
      obTiles.on("tileerror", () => {
        // Usar capa alternativa de edificaciones de OSM
        L.tileLayer(
          "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          { maxZoom: 18, opacity: 0.3 }
        ).addTo(obLayer);
      });
    }
  }, [yearSeleccionado, mostrarOpenBuildings, mostrarBrechas, mostrarExpansion]);

  return (
    <div className="relative h-full">
      <div ref={mapContainerRef} className="h-full w-full rounded-xl" />

      {/* Leyenda */}
      <div className="absolute bottom-4 left-4 bg-[#1e1e30]/95 backdrop-blur-sm p-3 rounded-lg border border-white/10 z-[1000] text-xs">
        <p className="font-semibold text-white mb-2">Leyenda</p>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#e63946] inline-block" />
            <span>Riesgo Crítico</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#f77f00] inline-block" />
            <span>Riesgo Alto</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ffd166] inline-block" />
            <span>Riesgo Medio</span>
          </div>
          {mostrarBrechas && (
            <>
              <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/10">
                <span className="w-3 h-3 rounded-full border-2 border-[#00843D] inline-block" />
                <span>Cobertura Energía</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full border-2 border-[#00b4d8] inline-block" />
                <span>Cobertura Acueducto</span>
              </div>
            </>
          )}
          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/10">
            <span className="w-6 border-t-2 border-dashed border-[#00b4d8] inline-block" />
            <span>Perímetro urbano</span>
          </div>
        </div>
      </div>

      {/* Panel info asentamiento */}
      {selectedAsentamiento && (
        <div className="absolute top-4 right-4 bg-[#1e1e30]/95 backdrop-blur-sm p-4 rounded-lg border border-white/10 z-[1000] w-72 animate-fade-in">
          <button
            onClick={() => setSelectedAsentamiento(null)}
            className="absolute top-2 right-2 text-gray-400 hover:text-white"
          >
            ✕
          </button>
          <h3
            className="font-bold text-base mb-1"
            style={{ color: riesgoColor[selectedAsentamiento.riesgo] }}
          >
            {selectedAsentamiento.name}
          </h3>
          <p className="text-xs text-gray-400 mb-2">
            {selectedAsentamiento.municipio} | Riesgo {selectedAsentamiento.riesgo}
          </p>
          <p className="text-xs text-gray-300 mb-3">{selectedAsentamiento.descripcion}</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-white/5 rounded p-2">
              <p className="text-gray-400">Viviendas est.</p>
              <p className="text-white font-semibold">{selectedAsentamiento.estimado_viviendas}</p>
            </div>
            <div className="bg-white/5 rounded p-2">
              <p className="text-gray-400">Demanda est.</p>
              <p className="text-cyan-400 font-semibold">
                {(parseInt(selectedAsentamiento.estimado_viviendas.replace(/[~,]/g, "")) * 3.2 * 150 / 86400).toFixed(1)} L/s
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
