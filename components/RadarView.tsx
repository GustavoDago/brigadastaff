import React from 'react';
import { MapPin, ShieldCheck, Zap } from 'lucide-react';

interface RadarViewProps {
  onRequestStaff: () => void;
  locationName: string;
}

export const RadarView: React.FC<RadarViewProps> = ({ onRequestStaff, locationName }) => {
  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      {/* Simulated Map Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-orange-500 rounded-full animate-ping" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-gray-500 rounded-full" />
        <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-gray-500 rounded-full" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 border-2 border-orange-200 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 border-2 border-orange-300 rounded-full -translate-x-1/2 -translate-y-1/2" />
        {/* Street Grid pattern */}
        <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-between p-6">
        {/* Header Area */}
        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-slate-600 mb-1">
            <MapPin size={16} className="text-orange-600" />
            <span className="text-xs font-semibold tracking-wider uppercase">Tu Ubicación</span>
          </div>
          <h2 className="text-lg font-bold text-slate-900">{locationName}</h2>
          <div className="mt-2 flex items-center gap-2 text-green-700 bg-green-50 px-3 py-1 rounded-full w-fit">
            <ShieldCheck size={14} />
            <span className="text-xs font-medium">Zona Segura Brigada</span>
          </div>
        </div>

        {/* Center Radar Visuals (Abstract) */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative">
            <div className="w-32 h-32 bg-orange-100 rounded-full flex items-center justify-center animate-pulse">
              <MapPin size={48} className="text-orange-600" />
            </div>
            <div className="absolute -top-4 -right-12 bg-white px-3 py-1 rounded-lg shadow-md border border-slate-100 transform rotate-6">
              <span className="text-xs font-bold text-slate-700">Carlos (2m)</span>
            </div>
            <div className="absolute -bottom-2 -left-12 bg-white px-3 py-1 rounded-lg shadow-md border border-slate-100 transform -rotate-3">
              <span className="text-xs font-bold text-slate-700">Ana (5m)</span>
            </div>
          </div>
        </div>

        {/* Bottom Action Area */}
        <div className="space-y-4">
          <div className="bg-slate-900/5 p-3 rounded-xl text-center">
            <p className="text-sm text-slate-600 font-medium">
              <span className="text-orange-600 font-bold">● 54 brigadistas</span> verificados cerca de ti
            </p>
          </div>
          
          <button 
            onClick={onRequestStaff}
            className="w-full bg-orange-600 hover:bg-orange-700 active:scale-95 transition-all text-white font-black text-xl py-5 rounded-2xl shadow-xl shadow-orange-200 flex items-center justify-center gap-3"
          >
            <Zap className="fill-current" />
            SOLICITAR STAFF
          </button>
        </div>
      </div>
    </div>
  );
};
