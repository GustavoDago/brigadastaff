export enum AppView {
  RADAR = 'RADAR',
  BOOKING = 'BOOKING',
  SEARCHING = 'SEARCHING',
  MATCH = 'MATCH',
  WALLET = 'WALLET',
  CONFIRMED = 'CONFIRMED'
}

export interface Candidate {
  id: number;
  nombre: string;
  rol: string;
  estrellas: number;
  verificado: boolean;
  distancia_minutos: number;
  talla_uniforme: string;
  tarifa_sugerida: number;
  estado: string;
}

export interface RestaurantData {
  restaurante: string;
  ubicacion: string;
  candidatos_demo: Candidate[];
}

export interface ShiftDetails {
  role: string;
  startTime: string;
  endTime: string;
  offerPrice: number;
  isAutomatic: boolean;
}
