
import React from 'react';
import { WindowIcon } from './icons/WindowIcon';

export const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-4 flex items-center">
                <WindowIcon className="h-8 w-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-slate-800 ml-3">
                    Ventanas Perfectas
                </h1>
                <span className="ml-4 text-sm font-medium text-slate-500">Configurador de Pedidos</span>
            </div>
        </header>
    );
};
