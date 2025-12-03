import React, { useState } from 'react';
import { Clock, DollarSign, Users, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import { ShiftDetails } from '../types';
import { ROLE_PRICING } from '../constants';

interface BookingFormProps {
  onSubmit: (details: ShiftDetails) => void;
  onBack: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({ onSubmit, onBack }) => {
  const [role, setRole] = useState('Mesero');
  // Initialize with the base price of the default role
  const [offerPrice, setOfferPrice] = useState(ROLE_PRICING['Mesero'].base);
  const [isAutomatic, setIsAutomatic] = useState(true);
  const [startTime, setStartTime] = useState('19:00');
  const [endTime, setEndTime] = useState('02:00');

  // Handle role change and auto-update price logic (Nielsen: Match system with real world)
  const handleRoleChange = (newRole: string) => {
    setRole(newRole);
    const pricing = ROLE_PRICING[newRole];
    if (pricing) {
      setOfferPrice(pricing.base);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      role,
      startTime,
      endTime,
      offerPrice,
      isAutomatic
    });
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val);
  };

  const currentPricing = ROLE_PRICING[role] || { min: 0, max: 0 };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 border-b border-slate-100">
        <button onClick={onBack} className="text-slate-400 text-sm font-medium hover:text-slate-600">
          ← Cancelar
        </button>
        <h2 className="text-xl font-bold text-slate-900 mt-2">Detalles del Turno</h2>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-8">
        
        {/* Role Selection */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Users size={16} /> ¿Qué necesitas hoy?
          </label>
          <div className="grid grid-cols-2 gap-3">
            {Object.keys(ROLE_PRICING).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleChange(r)}
                className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all ${
                  role === r 
                    ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-sm' 
                    : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Time Selection */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
            <Clock size={16} /> Horario Estimado
          </label>
          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="flex-1">
              <label className="text-xs text-slate-400 block mb-1">Inicio</label>
              <input 
                type="time" 
                value={startTime} 
                onChange={(e) => setStartTime(e.target.value)}
                className="bg-transparent font-bold text-slate-800 focus:outline-none w-full" 
              />
            </div>
            <div className="text-slate-300">→</div>
            <div className="flex-1 text-right">
              <label className="text-xs text-slate-400 block mb-1">Fin</label>
              <input 
                type="time" 
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="bg-transparent font-bold text-slate-800 focus:outline-none w-full text-right" 
              />
            </div>
          </div>
        </div>

        {/* Price Offer */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <DollarSign size={16} /> Tarifa Ofrecida
            </label>
            {offerPrice > currentPricing.max && (
              <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                <TrendingUp size={10} /> Alta probabilidad
              </span>
            )}
          </div>
          
          <div className="relative">
             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
             <input
              type="number"
              value={offerPrice}
              onChange={(e) => setOfferPrice(Number(e.target.value))}
              className="w-full pl-8 pr-4 py-4 bg-white border border-slate-300 rounded-xl text-xl font-bold text-slate-900 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none shadow-sm transition-all"
              step="5000"
             />
             <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
               COP
             </div>
          </div>
          <div className="flex justify-between items-center text-xs">
             <p className="text-slate-400">
               Promedio {role}: <span className="text-slate-600 font-medium">{formatCurrency(currentPricing.min)} - {formatCurrency(currentPricing.max)}</span>
             </p>
          </div>
        </div>

        {/* Toggle Mode */}
        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex items-center justify-between">
          <div>
            <h4 className="font-bold text-indigo-900 text-sm flex items-center gap-2">
              <Sparkles size={14} className="text-indigo-600" />
              Asignación Automática
            </h4>
            <p className="text-xs text-indigo-700/80 mt-1 max-w-[200px]">
              El sistema elegirá al mejor {role.toLowerCase()} disponible en &lt; 2 min.
            </p>
          </div>
          <button 
            type="button"
            onClick={() => setIsAutomatic(!isAutomatic)}
            className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${isAutomatic ? 'bg-indigo-600' : 'bg-slate-300'}`}
          >
            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${isAutomatic ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

      </form>

      <div className="p-4 border-t border-slate-100 bg-white">
        <button 
          onClick={handleSubmit}
          className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
        >
          BUSCAR {role.toUpperCase()} <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};