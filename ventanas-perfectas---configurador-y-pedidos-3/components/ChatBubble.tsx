import React from 'react';
import { ChatIcon } from './icons/ChatIcon';

interface ChatBubbleProps {
    onClick: () => void;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="fixed bottom-6 right-6 bg-blue-600 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 z-50"
            aria-label="Abrir chat de ayuda"
        >
            <ChatIcon className="w-8 h-8" />
        </button>
    );
};