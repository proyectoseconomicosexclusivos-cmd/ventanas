import React, { useState, useRef, useEffect } from 'react';
import { sendMessageToChatStream } from '../services/geminiService';
import { CloseIcon } from './icons/CloseIcon';
import { SendIcon } from './icons/SendIcon';
import { WindowIcon } from './icons/WindowIcon';

interface AIChatWindowProps {
    onClose: () => void;
}

type Message = {
    role: 'user' | 'model';
    text: string;
};

export const AIChatWindow: React.FC<AIChatWindowProps> = ({ onClose }) => {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'model', text: '¡Hola! Soy tu asistente de IA. ¿En qué puedo ayudarte con tu pedido de ventanas?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLoading || !input.trim()) return;

        const userMessageText = input;
        setMessages(prev => [...prev, { role: 'user', text: userMessageText }]);
        setInput('');
        setIsLoading(true);

        // Añadir un marcador de posición para la respuesta del modelo para el streaming
        setMessages(prev => [...prev, { role: 'model', text: '' }]);

        try {
            const response = await sendMessageToChatStream(userMessageText);

            if (!response.body) {
                throw new Error("La respuesta del servidor no contiene un cuerpo.");
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split('\n\n');
                buffer = lines.pop() || ''; // Mantener el mensaje incompleto en el buffer

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        try {
                            const data = JSON.parse(line.substring(6));
                            if (data.text) {
                                setMessages(prev => {
                                    const lastMsgIndex = prev.length - 1;
                                    const newMessages = [...prev];
                                    if (lastMsgIndex >= 0 && newMessages[lastMsgIndex].role === 'model') {
                                        newMessages[lastMsgIndex].text += data.text;
                                    }
                                    return newMessages;
                                });
                            }
                        } catch (e) {
                            console.error('Error al parsear los datos del streaming:', e);
                        }
                    }
                }
            }
        } catch (error) {
            console.error("Error en el chat:", error);
            setMessages(prev => {
                const lastMsgIndex = prev.length - 1;
                const updatedMessages = [...prev];
                if(lastMsgIndex >= 0 && updatedMessages[lastMsgIndex].role === 'model') {
                     updatedMessages[lastMsgIndex].text = 'Lo siento, ha ocurrido un error. Por favor, inténtalo de nuevo más tarde.';
                }
                return updatedMessages;
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-24 right-6 w-full max-w-sm h-full max-h-[600px] bg-white rounded-xl shadow-2xl flex flex-col z-50 transform transition-all duration-300 ease-out origin-bottom-right">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b bg-slate-50 rounded-t-xl">
                 <div className="flex items-center">
                    <WindowIcon className="h-6 w-6 text-blue-600" />
                    <h3 className="text-lg font-bold text-slate-800 ml-2">Asistente IA</h3>
                </div>
                <button onClick={onClose} className="p-1 text-slate-500 hover:text-slate-800 hover:bg-slate-200 rounded-full">
                    <CloseIcon className="w-6 h-6" />
                </button>
            </div>

            {/* Messages */}
            <div className="flex-grow p-4 overflow-y-auto bg-slate-100/50">
                <div className="space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-xs md:max-w-md lg:max-w-xs px-4 py-2 rounded-2xl ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-800'}`}>
                                <p className="text-sm whitespace-pre-wrap">{msg.text}{msg.role === 'model' && isLoading && index === messages.length - 1 ? '...' : ''}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t">
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        placeholder="Escribe tu pregunta..."
                        className="flex-grow p-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                        disabled={isLoading}
                    />
                    <button type="submit" disabled={isLoading || !input.trim()} className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-slate-400">
                        <SendIcon className="w-6 h-6" />
                    </button>
                </form>
            </div>
        </div>
    );
};