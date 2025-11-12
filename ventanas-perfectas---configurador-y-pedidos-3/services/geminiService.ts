import { WindowConfig } from '../types';

export const getWindowConfigFromText = async (prompt: string): Promise<Partial<WindowConfig>> => {
    try {
        const response = await fetch('/api/gemini-proxy', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'config', payload: { prompt } }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `La solicitud a la API falló con el estado ${response.status}`);
        }

        const parsedConfig = await response.json();
        
        // Mantener la lógica de mapeo de colores en el cliente
        if(parsedConfig.color) {
            const colorMap: {[key: string]: string} = { 'blanco': 'Blanco', 'negro': 'Negro', 'gris': 'Gris Antracita', 'plata': 'Plata', 'madera': 'Imitación Madera' };
            const lowerCaseColor = parsedConfig.color.toLowerCase();
            for (const key in colorMap) {
                if(lowerCaseColor.includes(key)){
                    parsedConfig.color = colorMap[key];
                    break;
                }
            }
        }
        
        return parsedConfig;

    } catch (error) {
        console.error("Error al contactar con el proxy de Gemini:", error);
        throw new Error("No se pudo procesar la descripción. Inténtalo de nuevo.");
    }
};

export const sendMessageToChatStream = async (message: string): Promise<Response> => {
     const response = await fetch('/api/gemini-proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'chat', payload: { message } }),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `La solicitud a la API falló con el estado ${response.status}`);
    }

    return response;
};
