import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-white border-t border-slate-200 mt-12">
            <div className="container mx-auto px-4 py-6 text-center text-sm text-slate-500">
                <p>&copy; {new Date().getFullYear()} Ventanas Perfectas S.L. Todos los derechos reservados.</p>
                <p className="mt-1">Diseño y fabricación de ventanas a medida.</p>
            </div>
        </footer>
    );
};