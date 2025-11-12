
import React, { useState, useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

interface PaymentConfirmationProps {
    orderNumber: string;
    onNewOrder: () => void;
}

export const PaymentConfirmation: React.FC<PaymentConfirmationProps> = ({ orderNumber, onNewOrder }) => {
    const [file, setFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [isUploaded, setIsUploaded] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = () => {
        if (!file) return;
        setIsUploading(true);
        // Simulate upload
        setTimeout(() => {
            setIsUploading(false);
            setIsUploaded(true);
        }, 2000);
    };

    if (isUploaded) {
        return (
            <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl mx-auto text-center">
                 <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-slate-800 mb-2">¡Pedido Confirmado!</h2>
                <p className="text-slate-600 mb-4">Hemos recibido tu comprobante para el pedido <span className="font-bold">{orderNumber}</span>. ¡Nos ponemos manos a la obra!</p>
                <p className="text-sm text-slate-500 mb-6">En breve recibirás un email de confirmación final. El plazo de fabricación estimado es de 15 días laborables.</p>
                <button onClick={onNewOrder} className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md shadow-sm hover:bg-blue-700">
                    Realizar un Nuevo Pedido
                </button>
            </div>
        )
    }

    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Confirmar Pago</h2>
            <p className="text-slate-500 mb-6">Sube el comprobante de la transferencia para el pedido <span className="font-bold">{orderNumber}</span>.</p>
            
            <div 
                className={`relative block w-full border-2 ${file ? 'border-blue-400' : 'border-slate-300'} border-dashed rounded-lg p-12 text-center hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer`}
                onClick={() => fileInputRef.current?.click()}
            >
                <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} accept="image/*,.pdf" />
                <UploadIcon className="mx-auto h-12 w-12 text-slate-400" />
                <span className="mt-2 block text-sm font-medium text-slate-900">
                    {file ? `Archivo seleccionado: ${file.name}` : 'Haz clic para seleccionar un archivo'}
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                    PNG, JPG, PDF hasta 10MB
                </span>
            </div>

            {file && (
                 <div className="mt-6 text-center">
                     <button 
                        onClick={handleUpload} 
                        disabled={isUploading}
                        className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400">
                         {isUploading ? (
                             <>
                                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                 </svg>
                                 Subiendo...
                             </>
                         ) : 'Enviar Comprobante'}
                     </button>
                 </div>
            )}
        </div>
    );
};
