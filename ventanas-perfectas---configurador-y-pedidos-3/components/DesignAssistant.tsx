
import React, { useState } from 'react';
import { getWindowConfigFromText } from '../services/geminiService';
import { WindowConfig } from '../types';
import { MagicIcon } from './icons/MagicIcon';

interface DesignAssistantProps {
    onConfigChange: (config: Partial<WindowConfig>) => void;
}

export const DesignAssistant: React.FC<DesignAssistantProps> = ({ onConfigChange }) => {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async () => {
        if (!prompt) return;
        setIsLoading(true);
        setError(null);
        try {
            const result = await getWindowConfigFromText(prompt);
            onConfigChange(result);
        } catch (err: any) {
            setError(err.message || 'Ha ocurrido un error.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-blue-50 border-2 border-blue-200 p-4 rounded-lg">
            <div className="flex items-center mb-2">
                <MagicIcon className="w-6 h-6 text-blue-600 mr-2" />
                <h3 className="text-lg font-semibold text-blue-800">Asistente de Diseño IA</h3>
            </div>
            <p className="text-sm text-blue-700 mb-3">
                Describe la ventana que necesitas y la configuraremos por ti.
                <br/>
                Ej: "Una ventana abatible de PVC blanco, de 150cm de ancho y 120 de alto, con doble cristal."
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe tu ventana aquí..."
                    className="flex-grow p-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    disabled={isLoading}
                />
                <button
                    onClick={handleSubmit}
                    disabled={isLoading || !prompt}
                    className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md shadow-sm hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Procesando...
                        </>
                    ) : 'Configurar'}
                </button>
            </div>
            {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
        </div>
    );
};
