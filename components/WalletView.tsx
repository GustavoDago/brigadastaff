import React from 'react';
import { Check, Shield, Wallet, ArrowLeft } from 'lucide-react';
import { Candidate, ShiftDetails } from '../types';
import { SERVICE_FEE_PERCENTAGE } from '../constants';

interface WalletViewProps {
  shiftDetails: ShiftDetails;
  candidate: Candidate;
  onReset: () => void;
}

export const WalletView: React.FC<WalletViewProps> = ({ shiftDetails, candidate, onReset }) => {
  const serviceFee = shiftDetails.offerPrice * SERVICE_FEE_PERCENTAGE;
  const total = shiftDetails.offerPrice + serviceFee;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header Success */}
      <div className="bg-green-600 text-white p-6 pt-10 rounded-b-3xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-md">
            <Check size={32} className="text-green-600 stroke-[3]" />
          </div>
          <h2 className="text-2xl font-bold mb-1">¡Staff Confirmado!</h2>
          <p className="opacity-90 font-medium">{candidate.nombre} va en camino.</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        
        {/* Invoice Card */}
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 mb-6">
          <h3 className="text-slate-900 font-bold mb-4 flex items-center gap-2">
            <Wallet size={18} className="text-slate-500" />
            Resumen de Reserva
          </h3>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Turno ({candidate.rol})</span>
              <span className="font-medium">{formatCurrency(shiftDetails.offerPrice)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span className="flex items-center gap-1">
                Tarifa de Servicio <Shield size={12} className="text-orange-500" />
              </span>
              <span className="font-medium">{formatCurrency(serviceFee)}</span>
            </div>
            <div className="border-t border-slate-200 my-2"></div>
            <div className="flex justify-between text-slate-900 text-lg font-bold">
              <span>Total a pagar</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mb-8">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Método de Pago Seleccionado</h4>
          <div className="flex items-center gap-3 p-3 border-2 border-indigo-600 bg-indigo-50 rounded-xl relative">
            <div className="w-10 h-10 bg-indigo-900 rounded-lg flex items-center justify-center text-white text-[10px] font-bold leading-tight text-center">
               NE<br/>QUI
            </div>
            <div>
              <p className="font-bold text-slate-900">Nequi Colombia</p>
              <p className="text-xs text-slate-500">Saldo disponible: $850.000</p>
            </div>
            <div className="absolute right-3 top-3">
               <div className="w-4 h-4 bg-indigo-600 rounded-full border-[3px] border-white ring-1 ring-indigo-600"></div>
            </div>
          </div>
          
          <div className="mt-3 flex items-center gap-3 p-3 border border-slate-200 rounded-xl opacity-60 grayscale">
            <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center text-black font-bold text-xs">
              Ban
            </div>
            <div>
              <p className="font-bold text-slate-900">Bancolombia</p>
              <p className="text-xs text-slate-500">**** 4291</p>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-blue-800 text-xs leading-relaxed">
          <span className="font-bold block mb-1">Garantía Brigada:</span>
          El pago solo se libera al brigadista cuando finalice el turno y califiques el servicio. Tienes 45 minutos para cancelar sin costo.
        </div>

      </div>

      <div className="p-4 border-t border-slate-100">
        <button 
          onClick={onReset}
          className="w-full text-slate-500 font-bold py-4 hover:text-slate-800 flex items-center justify-center gap-2"
        >
          <ArrowLeft size={16} /> Volver al Inicio
        </button>
      </div>
    </div>
  );
};
