import React from 'react';
import { Search } from 'lucide-react';

export const SearchingOverlay: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-slate-900/95 z-50 flex flex-col items-center justify-center text-white p-8 text-center backdrop-blur-md">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-orange-500 rounded-full animate-ping opacity-25"></div>
        <div className="relative bg-orange-600 w-24 h-24 rounded-full flex items-center justify-center shadow-2xl shadow-orange-500/50">
           <Search size={40} className="animate-pulse" />
        </div>
      </div>
      
      <h3 className="text-2xl font-bold mb-2">Conectando...</h3>
      <p className="text-slate-300 mb-8">Buscando a los mejores profesionales cerca de la Zona Rosa.</p>

      <div className="w-full max-w-xs bg-slate-800 h-1.5 rounded-full overflow-hidden">
        <div className="h-full bg-orange-500 animate-[progress_2s_ease-in-out_infinite]" style={{ width: '50%' }}></div>
      </div>
      
      <div className="mt-8 grid grid-cols-3 gap-4 opacity-50 text-xs">
        <div className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-full bg-slate-700"></div>
          <span>Verificando</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-full bg-slate-700"></div>
          <span>Distancia</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="w-8 h-8 rounded-full bg-slate-700"></div>
          <span>Rating</span>
        </div>
      </div>
      
      <style>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};
