import React from 'react';
import { Star, MapPin, CheckCircle, Shirt, Clock } from 'lucide-react';
import { Candidate } from '../types';

interface MatchCardProps {
  candidate: Candidate;
  onAccept: () => void;
  onReject: () => void;
}

export const MatchCard: React.FC<MatchCardProps> = ({ candidate, onAccept, onReject }) => {
  return (
    <div className="flex flex-col h-full bg-slate-50 p-4">
      <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          
          {/* Header Image Area */}
          <div className="h-32 bg-orange-600 relative overflow-hidden">
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
             <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
          
          <div className="px-6 pb-6 relative">
            {/* Avatar */}
            <div className="relative -mt-16 mb-4 flex justify-between items-end">
              <div className="relative">
                <img 
                  src={`https://picsum.photos/seed/${candidate.id}/150/150`} 
                  alt={candidate.nombre}
                  className="w-28 h-28 rounded-2xl border-4 border-white shadow-lg object-cover bg-slate-200"
                />
                {candidate.verificado && (
                  <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white p-1.5 rounded-full border-2 border-white shadow-sm" title="Verificado">
                    <CheckCircle size={14} fill="currentColor" className="text-white" />
                  </div>
                )}
              </div>
              <div className="bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-lg flex items-center gap-1 font-bold shadow-sm border border-yellow-100">
                <Star size={16} fill="currentColor" />
                <span>{candidate.estrellas}</span>
              </div>
            </div>

            {/* Info */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900">{candidate.nombre}</h2>
              <p className="text-slate-500 font-medium">{candidate.rol}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Clock size={14} /> <span className="text-xs font-semibold">Llegada</span>
                </div>
                <p className="text-slate-800 font-bold">{candidate.distancia_minutos} min</p>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="flex items-center gap-2 text-slate-400 mb-1">
                  <Shirt size={14} /> <span className="text-xs font-semibold">Uniforme</span>
                </div>
                <p className="text-slate-800 font-bold">Talla {candidate.talla_uniforme}</p>
              </div>
            </div>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
               <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded border border-green-100 font-medium">Antecedentes OK</span>
               <span className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded border border-orange-100 font-medium">Curso Manipulación</span>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button 
                onClick={onReject}
                className="flex-1 py-4 rounded-xl border-2 border-slate-100 text-slate-500 font-bold hover:bg-slate-50 transition-colors"
              >
                Rechazar
              </button>
              <button 
                onClick={onAccept}
                className="flex-[2] py-4 rounded-xl bg-orange-600 text-white font-bold shadow-lg shadow-orange-200 hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle size={20} />
                ACEPTAR
              </button>
            </div>

          </div>
        </div>
        <p className="text-center text-xs text-slate-400 mt-4">
          Al aceptar, se bloqueará el saldo en tu billetera.
        </p>
      </div>
    </div>
  );
};
