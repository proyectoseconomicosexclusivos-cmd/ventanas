import React from 'react';
import { AppView } from '../types';
import { ConfigIcon } from './icons/ConfigIcon';
import { InfoIcon } from './icons/InfoIcon';
import { QuestionIcon } from './icons/QuestionIcon';


interface NavigationProps {
    currentView: AppView;
    setView: (view: AppView) => void;
}

const navItems = [
    { view: AppView.Configurator, label: 'Configurador', icon: <ConfigIcon className="w-5 h-5"/> },
    { view: AppView.TechnicalInfo, label: 'Información Técnica', icon: <InfoIcon className="w-5 h-5"/> },
    { view: AppView.FAQ, label: 'Preguntas Frecuentes', icon: <QuestionIcon className="w-5 h-5"/> },
]

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
    return (
        <nav className="bg-white shadow-sm sticky top-0 z-40">
            <div className="container mx-auto px-4">
                <div className="flex justify-center items-center -mb-px">
                    {navItems.map((item) => (
                        <button
                            key={item.label}
                            onClick={() => setView(item.view)}
                            className={`flex items-center gap-2 px-4 sm:px-6 py-3 text-sm font-medium border-b-2 transition-colors duration-200 ease-in-out
                                ${
                                    currentView === item.view
                                        ? 'border-blue-600 text-blue-600'
                                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                                }
                            `}
                        >
                            {item.icon}
                            <span className="hidden sm:inline">{item.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
}