
import React from 'react';
import { OrderDetails } from '../types';
import { WindowIcon } from './icons/WindowIcon';

interface InvoiceProps {
    order: OrderDetails;
    onConfirmPayment: () => void;
}

export const Invoice: React.FC<InvoiceProps> = ({ order, onConfirmPayment }) => {
    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-4xl mx-auto">
            <div className="border-b border-slate-200 pb-6 mb-6">
                <div className="flex justify-between items-start">
                    <div>
                         <div className="flex items-center mb-2">
                             <WindowIcon className="h-8 w-8 text-blue-600" />
                             <h1 className="text-2xl font-bold text-slate-800 ml-3">Ventanas Perfectas S.L.</h1>
                         </div>
                        <p className="text-slate-500 text-sm">C/ de la Innovación, 123, 28080 Madrid</p>
                    </div>
                    <div className="text-right">
                        <h2 className="text-3xl font-bold text-blue-600">FACTURA</h2>
                        <p className="text-slate-600">Nº: {order.orderNumber}</p>
                        <p className="text-slate-600">Fecha: {order.orderDate}</p>
                    </div>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                    <h3 className="font-semibold text-slate-700 mb-2">Facturar a:</h3>
                    <p className="font-bold">{order.customerName}</p>
                    <p>{order.deliveryAddress}</p>
                    <p>{order.email}</p>
                    <p>{order.phone}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                     <h3 className="font-semibold text-slate-700 mb-2">Instrucciones de Pago:</h3>
                     <p className="text-sm text-slate-600">Para confirmar tu pedido, por favor realiza una transferencia bancaria por el importe total a la siguiente cuenta:</p>
                     <div className="mt-3 space-y-1 text-sm font-mono bg-white p-3 rounded">
                        <p><span className="font-semibold">Titular:</span> Ventanas Perfectas S.L.</p>
                        <p><span className="font-semibold">IBAN:</span> ES00 1234 5678 9012 3456 7890</p>
                        <p><span className="font-semibold">Banco:</span> Banco Ficticio S.A.</p>
                        <p><span className="font-semibold">Concepto:</span> Pedido {order.orderNumber}</p>
                     </div>
                </div>
            </div>

            <div>
                <h3 className="font-semibold text-slate-700 mb-3">Detalles del Pedido:</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-100 text-sm text-slate-600">
                            <tr>
                                <th className="p-3 font-medium">Descripción</th>
                                <th className="p-3 font-medium text-right">Precio (IVA incl.)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {order.items.map(item => (
                                <tr key={item.id} className="border-b border-slate-100">
                                    <td className="p-3">
                                        <p className="font-semibold text-slate-800">{item.config.type} de {item.config.material}</p>
                                        <p className="text-sm text-slate-500">{item.config.width}cm x {item.config.height}cm | {item.config.profile} | {item.config.glass} | {item.config.color}</p>
                                    </td>
                                    <td className="p-3 text-right font-medium">{item.price.toFixed(2)} €</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot className="font-semibold">
                            <tr>
                                <td className="p-3 pt-4 text-right">Subtotal:</td>
                                <td className="p-3 pt-4 text-right">{order.subtotal.toFixed(2)} €</td>
                            </tr>
                             <tr>
                                <td className="p-3 text-right">IVA (21%):</td>
                                <td className="p-3 text-right">{order.vatAmount.toFixed(2)} €</td>
                            </tr>
                            <tr className="text-lg">
                                <td className="p-3 text-right border-t-2 border-slate-200">Total:</td>
                                <td className="p-3 text-right text-blue-600 border-t-2 border-slate-200">{order.totalCost.toFixed(2)} €</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-200 text-center">
                <p className="text-slate-600 mb-4">Una vez realizada la transferencia, sube el comprobante para que podamos empezar a fabricar tus ventanas.</p>
                <button onClick={onConfirmPayment} className="px-8 py-3 bg-green-600 text-white font-bold rounded-md shadow-sm hover:bg-green-700 transition-colors">
                    He realizado el pago, subir comprobante
                </button>
            </div>
        </div>
    );
};