import React, { useState } from 'react';

interface CheckoutFormProps {
    onPlaceOrder: (details: { customerName: string; email: string; phone: string; deliveryAddress: string }) => void;
    onBack: () => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({ onPlaceOrder, onBack }) => {
    const [formData, setFormData] = useState({
        customerName: '',
        email: '',
        phone: '',
        deliveryAddress: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simple validation
        // FIX: The type of `val` can be inferred as `unknown`, so we explicitly convert it to a string before calling `trim`.
        if (Object.values(formData).some(val => String(val).trim() === '')) {
            alert('Por favor, rellena todos los campos.');
            return;
        }
        onPlaceOrder(formData);
    };

    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Información de Contacto y Envío</h2>
            <p className="text-slate-500 mb-6">Introduce tus datos para finalizar el pedido.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="customerName" className="block text-sm font-medium text-slate-700">Nombre Completo</label>
                    <input type="text" name="customerName" id="customerName" value={formData.customerName} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700">Correo Electrónico</label>
                        <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-700">Teléfono</label>
                        <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                    </div>
                </div>
                <div>
                    <label htmlFor="deliveryAddress" className="block text-sm font-medium text-slate-700">Dirección de Entrega Completa</label>
                    <textarea name="deliveryAddress" id="deliveryAddress" rows={3} value={formData.deliveryAddress} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500" required></textarea>
                </div>
                <div className="flex flex-col-reverse sm:flex-row justify-end gap-4 pt-4 border-t border-slate-200">
                    <button type="button" onClick={onBack} className="px-6 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Volver
                    </button>
                    <button type="submit" className="px-6 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Generar Factura y Realizar Pedido
                    </button>
                </div>
            </form>
        </div>
    );
};