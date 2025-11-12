
import React, { useState, useMemo, useCallback } from 'react';
import { WindowConfig, WindowType, Material, GlassType, CartItem, Profile } from '../types';
import { COLORS, PRICING, VAT_RATE } from '../constants';
import { DesignAssistant } from './DesignAssistant';
import { AddToCartIcon } from './icons/AddToCartIcon';

interface WindowConfiguratorProps {
    onAddToCart: (item: CartItem) => void;
}

const WindowPreview: React.FC<{ config: WindowConfig }> = ({ config }) => {
    const aspectRatio = config.width / config.height;
    const colorStyle = COLORS.find(c => c.name === config.color)?.value || '#FFFFFF';

    return (
        <div className="relative w-full h-64 bg-slate-200 rounded-lg flex items-center justify-center p-4 overflow-hidden">
            <div
                className="bg-sky-300/50 relative transition-all duration-300 ease-in-out border-8"
                style={{ 
                    width: `${Math.min(90, 90 * aspectRatio)}%`,
                    height: `${Math.min(90, 90 / aspectRatio)}%`,
                    borderColor: colorStyle,
                    boxShadow: `0 4px 15px rgba(0,0,0,0.2)`
                }}
            >
                {config.hasGrilles && (
                    <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-0">
                        <div className="border-r-2 border-b-2" style={{ borderColor: colorStyle }}></div>
                        <div className="border-b-2" style={{ borderColor: colorStyle }}></div>
                        <div className="border-r-2" style={{ borderColor: colorStyle }}></div>
                        <div></div>
                    </div>
                )}
                <div className="absolute -top-1 -right-1 h-4 w-4 bg-gray-400/50 rounded-sm"></div>
            </div>
        </div>
    );
};


export const WindowConfigurator: React.FC<WindowConfiguratorProps> = ({ onAddToCart }) => {
    const [config, setConfig] = useState<WindowConfig>({
        type: WindowType.Sliding,
        width: 120,
        height: 100,
        material: Material.PVC,
        profile: Profile.VekaSoftline70,
        glass: GlassType.Double,
        color: 'Blanco',
        hasGrilles: false,
    });

    const handleConfigChange = <K extends keyof WindowConfig>(key: K, value: WindowConfig[K]) => {
        setConfig(prev => ({ ...prev, [key]: value }));
    };

    const updateConfig = (newConfig: Partial<WindowConfig>) => {
        setConfig(prev => ({ ...prev, ...newConfig }));
    }

    const price = useMemo(() => {
        const area = (config.width / 100) * (config.height / 100);
        let subtotal = PRICING.base;
        subtotal += area * (PRICING.perSquareMeter[config.material] || 0);
        subtotal *= PRICING.glassMultiplier[config.glass] || 1;
        subtotal *= PRICING.typeMultiplier[config.type] || 1;
        subtotal *= PRICING.profileMultiplier[config.profile] || 1;
        if (config.hasGrilles) {
            subtotal += PRICING.grilles;
        }
        const finalPrice = subtotal * (1 + VAT_RATE);
        return finalPrice;
    }, [config]);

    const handleAdd = () => {
        onAddToCart({ id: 0, config, price });
    };

    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Diseña tu Ventana</h2>
            <p className="text-slate-500 mb-6">Ajusta cada detalle y obtén una vista previa y precio al instante.</p>
            
            <DesignAssistant onConfigChange={updateConfig} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                {/* Controls */}
                <div className="space-y-6">
                    {/* Type, Material and Profile */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Ventana</label>
                            <select value={config.type} onChange={e => handleConfigChange('type', e.target.value as WindowType)} className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                                {Object.values(WindowType).map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Material</label>
                            <select value={config.material} onChange={e => handleConfigChange('material', e.target.value as Material)} className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                                {Object.values(Material).map(m => <option key={m} value={m}>{m}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Perfil</label>
                            <select value={config.profile} onChange={e => handleConfigChange('profile', e.target.value as Profile)} className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                                {Object.values(Profile).map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Dimensions */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Dimensiones (cm)</label>
                        <div className="flex items-center space-x-4 mt-2">
                            <span className="text-sm text-slate-500">Ancho: {config.width}</span>
                            <input type="range" min="50" max="300" value={config.width} onChange={e => handleConfigChange('width', parseInt(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
                        </div>
                        <div className="flex items-center space-x-4 mt-2">
                            <span className="text-sm text-slate-500">Alto: {config.height}</span>
                            <input type="range" min="50" max="250" value={config.height} onChange={e => handleConfigChange('height', parseInt(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
                        </div>
                    </div>

                    {/* Glass */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Cristal</label>
                        <select value={config.glass} onChange={e => handleConfigChange('glass', e.target.value as GlassType)} className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                            {Object.values(GlassType).map(g => <option key={g} value={g}>{g}</option>)}
                        </select>
                    </div>

                    {/* Color */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Color</label>
                        <div className="flex flex-wrap gap-2">
                            {COLORS.map(c => (
                                <button key={c.name} onClick={() => handleConfigChange('color', c.name)} className={`px-4 py-2 text-sm rounded-full border-2 transition-transform transform hover:scale-105 ${config.color === c.name ? 'border-blue-500 ring-2 ring-blue-500' : 'border-transparent'}`} style={{backgroundColor: c.value}}>
                                    <span className={c.textColor}>{c.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                    
                     {/* Grilles */}
                    <div className="flex items-center">
                        <input id="grilles" type="checkbox" checked={config.hasGrilles} onChange={e => handleConfigChange('hasGrilles', e.target.checked)} className="h-4 w-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500" />
                        <label htmlFor="grilles" className="ml-2 block text-sm text-slate-900">Añadir Cuarterones</label>
                    </div>
                </div>

                {/* Preview and Price */}
                <div className="flex flex-col justify-between">
                    <WindowPreview config={config} />
                    <div className="mt-6 text-center lg:text-right">
                        <p className="text-lg text-slate-600">Precio final (IVA incl.):</p>
                        <p className="text-4xl font-bold text-blue-600">{price.toFixed(2)} €</p>
                        <button onClick={handleAdd} className="mt-4 w-full lg:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                            <AddToCartIcon className="w-5 h-5 mr-2 -ml-1" />
                            Añadir al Pedido
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};