import { RestaurantData } from './types';

export const MOCK_DATA: RestaurantData = {
  restaurante: "La Brasa Gourmet - Zona Rosa",
  ubicacion: "Bogotá, Colombia",
  candidatos_demo: [
    {
      id: 1,
      "nombre": "Carlos Méndez",
      "rol": "Mesero Bilingüe",
      "estrellas": 4.9,
      "verificado": true,
      "distancia_minutos": 12,
      "talla_uniforme": "M",
      "tarifa_sugerida": 90000,
      "estado": "DISPONIBLE"
    },
    {
      id: 2,
      "nombre": "Ana Restrepo",
      "rol": "Bartender Pro",
      "estrellas": 4.7,
      "verificado": true,
      "distancia_minutos": 25,
      "talla_uniforme": "S",
      "tarifa_sugerida": 120000,
      "estado": "DISPONIBLE"
    }
  ]
};

export const SERVICE_FEE_PERCENTAGE = 0.12; // 12% app fee

// New pricing logic based on market roles (COP)
export const ROLE_PRICING: Record<string, { base: number, min: number, max: number }> = {
  'Steward': { base: 65000, min: 60000, max: 75000 },   // Entry level
  'Mesero': { base: 80000, min: 75000, max: 95000 },    // Standard
  'Bartender': { base: 95000, min: 90000, max: 120000 }, // Skilled
  'Cocinero': { base: 110000, min: 100000, max: 140000 } // High demand/Skill
};