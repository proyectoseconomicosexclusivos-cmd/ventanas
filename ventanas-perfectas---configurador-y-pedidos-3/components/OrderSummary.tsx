
import React from 'react';
import { CartItem } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface OrderSummaryProps {
    cart: CartItem[];
    onRemoveItem: (id: number) => void;
    onProceed: () => void;
}

const CartItemCard: React.FC<{ item: CartItem; onRemove: (id: number) => void }> = ({ item, onRemove }) => (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <p className="font-semibold text-slate-800">{item.config.type} de {item.config.material}</p>
            <p className="text-sm text-slate-500">
                {item.config.width}cm x {item.config.height}cm | {item.config.profile} | {item.config.glass} | Color: {item.config.color} {item.config.hasGrilles ? '| Con cuarterones' : ''}
            </p>
        </div>
        <div className="flex items-center gap-4 w-full sm:w-auto">
            <p className="font-bold text-lg text-blue-600 flex-grow sm:flex-grow-0">{item.price.toFixed(2)} €</p>
            <button onClick={() => onRemove(item.id)} className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-100 rounded-full transition-colors">
                <TrashIcon className="w-5 h-5" />
            </button>
        </div>
    </div>
);

export const OrderSummary: React.FC<OrderSummaryProps> = ({ cart, onRemoveItem, onProceed }) => {
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="mt-10 bg-white p-6 sm:p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Resumen del Pedido</h2>
            {cart.length === 0 ? (
                <p className="text-slate-500 text-center py-8">Aún no has añadido ninguna ventana a tu pedido.</p>
            ) : (
                <div className="space-y-4">
                    {cart.map(item => (
                        <CartItemCard key={item.id} item={item} onRemove={onRemoveItem} />
                    ))}
                    <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center">
                        <div className="text-xl font-bold text-slate-800">Total del Pedido (IVA incl.): <span className="text-blue-600">{total.toFixed(2)} €</span></div>
                        <button onClick={onProceed} className="mt-4 sm:mt-0 w-full sm:w-auto px-8 py-3 bg-green-600 text-white font-bold rounded-md shadow-sm hover:bg-green-700 transition-colors">
                            Continuar con el Pedido
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};