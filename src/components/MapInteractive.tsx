import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MAP_MARKERS } from '../data';
import { MapMarker } from '../types';
import { MapPin, Info, ArrowRight, HelpCircle } from 'lucide-react';

interface MapInteractiveProps {
  onExplore: () => void;
}

export default function MapInteractive({ onExplore }: MapInteractiveProps) {
  const [selectedLocation, setSelectedLocation] = useState<MapMarker | null>(MAP_MARKERS[3]); // Default to Robben Island

  const handleMarkerSelect = (marker: MapMarker) => {
    setSelectedLocation(marker);
    onExplore();
  };

  return (
    <div id="interactive-map-root" className="bg-white rounded-3xl p-6 border-2 border-gray-100 shadow-sm relative overflow-hidden">
      <div className="mb-4">
        <h3 className="font-display font-bold text-2xl text-gray-800 flex items-center gap-2">
          <MapPin className="text-sah-red h-6 w-6" />
          Where in the World? Interactive Geography
        </h3>
        <p className="text-sm text-gray-500 font-sans mt-0.5">
          South Africa lies at the southernmost tip of Africa. Click on the pins below to explore critical locations of struggle and freedom.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG Map of South Africa */}
        <div className="lg:col-span-6 bg-slate-50 rounded-2xl p-4 border border-slate-200/60 relative flex items-center justify-center min-h-[340px]">
          {/* Compass Rose */}
          <div className="absolute top-4 left-4 text-slate-400 text-[10px] font-mono select-none pointer-events-none flex flex-col items-center">
            <span className="font-bold">N</span>
            <div className="w-0.5 h-6 bg-slate-300 relative my-0.5">
              <div className="absolute top-0 left-[-2px] w-1.5 h-1.5 bg-slate-400 rounded-full" />
            </div>
            <span>S</span>
          </div>

          <svg
            viewBox="0 0 500 400"
            className="w-full max-w-[420px] aspect-auto text-slate-300 drop-shadow-md"
            style={{ filter: "drop-shadow(0px 8px 12px rgba(15, 23, 42, 0.04))" }}
          >
            {/* Indian & Atlantic Oceans */}
            <text x="50" y="320" className="fill-slate-400 font-mono text-[10px] italic font-semibold tracking-wider opacity-60">ATLANTIC OCEAN</text>
            <text x="310" y="360" className="fill-slate-400 font-mono text-[10px] italic font-semibold tracking-wider opacity-60">INDIAN OCEAN</text>

            {/* Approximate South African geographic borders shape */}
            <path
              d="M130,100 L210,130 L280,110 L350,115 L410,140 L440,190 L400,240 L380,290 L340,340 L280,360 L180,340 L120,310 L90,260 L80,200 L95,150 Z"
              fill="#e2e8f0"
              stroke="#cbd5e1"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Lesotho enclave (inside South Africa) */}
            <path
              d="M310,240 L340,230 L350,260 L320,270 Z"
              fill="#94a3b8"
              stroke="#cbd5e1"
              strokeWidth="2"
              fillOpacity="0.4"
            />
            <text x="315" y="255" className="fill-slate-600 font-display font-medium text-[8px] tracking-wide pointer-events-none">Lesotho</text>

            {/* Swaziland (Eswatini) helper */}
            <path
              d="M385,200 L410,195 L405,215 L385,215 Z"
              fill="#94a3b8"
              stroke="#cbd5e1"
              strokeWidth="2"
              fillOpacity="0.4"
            />
            <text x="385" y="210" className="fill-slate-600 font-display font-medium text-[7px] tracking-wide pointer-events-none">Eswatini</text>

            {/* Map Pin connections & Pulsing Circles for interactive markers */}
            {MAP_MARKERS.map((marker) => {
              // Convert virtual percentage scale to svg view coordinates
              const svgX = (marker.x / 100) * 500;
              const svgY = (marker.y / 100) * 400;
              const isSelected = selectedLocation?.id === marker.id;

              return (
                <g key={marker.id} className="cursor-pointer" onClick={() => handleMarkerSelect(marker)}>
                  {/* Pulse Effect */}
                  <circle
                    cx={svgX}
                    cy={svgY}
                    r={isSelected ? "14" : "7"}
                    fill={isSelected ? "#e03c31" : "#007a4a"}
                    fillOpacity="0.15"
                    className={isSelected ? "animate-ping" : ""}
                  />

                  {/* Marker Circle */}
                  <circle
                    cx={svgX}
                    cy={svgY}
                    r={isSelected ? "7" : "4.5"}
                    fill={isSelected ? "#e03c31" : "#007a4a"}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    style={{ transition: "all 0.3s ease" }}
                  />

                  {/* Tooltip Labels for important nodes */}
                  <text
                    x={svgX}
                    y={svgY - 12}
                    textAnchor="middle"
                    className={`font-display font-bold text-[9px] select-none pointer-events-none ${
                      isSelected ? "fill-sah-red" : "fill-slate-700"
                    }`}
                  >
                    {marker.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Quick selection tags */}
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5 justify-center">
            {MAP_MARKERS.map((marker) => (
              <button
                key={marker.id}
                onClick={() => handleMarkerSelect(marker)}
                className={`text-[10px] font-medium px-2.5 py-1 rounded-full border transition-all ${
                  selectedLocation?.id === marker.id
                    ? 'bg-sah-red hover:bg-sah-red/90 text-white border-sah-red shadow-sm font-semibold'
                    : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200'
                }`}
              >
                {marker.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Location Explanation Card */}
        <div className="lg:col-span-6 flex flex-col justify-center min-h-[300px]">
          <AnimatePresence mode="wait">
            {selectedLocation && (
              <motion.div
                key={selectedLocation.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-amber-50/50 border-2 border-dashed border-amber-200 rounded-2xl p-6"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-sah-clay uppercase font-bold tracking-widest mb-1.5">
                  <Info className="h-4 w-4" /> Geographical Context
                </div>
                <h4 className="font-display font-bold text-2xl text-gray-800 mb-2">
                  {selectedLocation.name}
                </h4>

                <div className="bg-white rounded-xl p-3 border border-amber-100 shadow-sm mb-3">
                  <p className="text-sm font-semibold text-gray-800 flex items-start gap-1.5">
                    <span className="text-lg leading-none mt-0.5">💡</span>
                    <span>{selectedLocation.fact}</span>
                  </p>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed font-sans mt-2">
                  {selectedLocation.details}
                </p>

                {/* Educational highlight */}
                <div className="mt-4 pt-4 border-t border-amber-200/60 flex items-center justify-between text-[11px] text-amber-900 font-mono">
                  <span>🗺️ Historical Node: {selectedLocation.name}</span>
                  <span className="text-sah-clay flex items-center gap-1">South Africa Map <ArrowRight className="h-3 w-3" /></span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
