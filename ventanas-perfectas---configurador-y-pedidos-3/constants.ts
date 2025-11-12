import { WindowType, Material, GlassType, Profile } from './types';

export const VAT_RATE = 0.21;

export const COLORS = [
    { name: 'Blanco', value: '#FFFFFF', textColor: 'text-black' },
    { name: 'Negro', value: '#2D3748', textColor: 'text-white' },
    { name: 'Gris Antracita', value: '#4A5568', textColor: 'text-white' },
    { name: 'Plata', value: '#E2E8F0', textColor: 'text-black' },
    { name: 'Imitación Madera', value: '#8B5A2B', textColor: 'text-white' },
];

// Nueva estructura de precios:
// El objetivo es que el PVP final para PVC + Softline 70 + Cristal Doble sea 378.79 €/m² (IVA incl.)
// PVP sin IVA = 378.79 / 1.21 = 313.05 €/m²
// Fórmula: perSquareMeter[PVC] * glassMultiplier[Double] = 313.05
// Si glassMultiplier[Double] = 1.3, entonces perSquareMeter[PVC] = 313.05 / 1.3 = 240.81
export const PRICING = {
    base: 90, // Base price
    perSquareMeter: {
        [Material.PVC]: 240.81,        // Base para alcanzar 378.79€/m² PVP
        [Material.Aluminum]: 288.97,    // ~20% más caro que PVC
        [Material.Wood]: 402.15,        // ~67% más caro que PVC
    },
    glassMultiplier: {
        [GlassType.Double]: 1.3,      // Base para el cálculo
        [GlassType.Triple]: 1.5,      // ~15% más caro que Doble
        [GlassType.Tempered]: 1.6,
        [GlassType.Laminated]: 1.8,
    },
    typeMultiplier: {
        [WindowType.Fixed]: 0.8,
        [WindowType.Sliding]: 1.0,
        [WindowType.Casement]: 1.1,
        [WindowType.TiltAndTurn]: 1.4,
        [WindowType.OsciloParalela]: 1.6,
    },
    profileMultiplier: {
        [Profile.VekaSoftline70]: 1.0,  // Base
        [Profile.VekaSoftline82]: 1.25, // 25% más caro
    },
    grilles: 135, // Flat fee for grilles
};