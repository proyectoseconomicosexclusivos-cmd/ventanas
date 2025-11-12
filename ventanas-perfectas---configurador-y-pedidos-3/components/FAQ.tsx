import React, { useState } from 'react';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

const faqs = [
    {
        question: '¿Las ventanas se entregan montadas?',
        answer: 'Sí, nuestras ventanas se entregan completamente ensambladas, con el cristal instalado y los herrajes montados, listas para su instalación en obra. Esto simplifica enormemente el proceso de montaje final.'
    },
    {
        question: '¿Qué necesito para descargar las ventanas en la obra?',
        answer: 'La entrega se realiza a pie de camión. Para pedidos pequeños o ventanas de tamaño manejable, dos personas suelen ser suficientes. Para ventanas de gran formato, pedidos voluminosos o si la obra está en un piso elevado, es responsabilidad del cliente disponer de los medios mecánicos necesarios (elevador, grúa, etc.) y del personal adecuado para la descarga y manipulación segura del material.'
    },
    {
        question: '¿Qué incluye el pedido exactamente?',
        answer: 'Cada ventana incluye el marco, la hoja(s) con el acristalamiento seleccionado y todos los herrajes de apertura y cierre ya instalados. El pedido no incluye la tornillería de fijación al muro, las espumas expansivas, ni los selladores perimetrales, ya que estos elementos deben ser seleccionados por el instalador en función del tipo de pared y las características de la obra.'
    },
    {
        question: '¿Cuál es el plazo de entrega estimado?',
        answer: 'Una vez que recibimos la confirmación del pago (mediante el envío del comprobante), el pedido entra en producción. El plazo de fabricación estimado es de 15 días laborables. A esto hay que sumarle el tiempo de transporte, que varía según la dirección de entrega final.'
    },
    {
        question: '¿Puedo cancelar o modificar mi pedido?',
        answer: 'Dado que cada ventana se fabrica a medida según las especificaciones únicas de cada cliente, no es posible realizar modificaciones ni cancelaciones una vez que el pedido ha entrado en la línea de producción (tras la confirmación del pago). Le recomendamos encarecidamente que revise todos los detalles en la factura proforma antes de proceder con el pago.'
    }
];

const FaqItem: React.FC<{ faq: { question: string, answer: string }, isOpen: boolean, onClick: () => void }> = ({ faq, isOpen, onClick }) => {
    return (
        <div className="border-b border-slate-200 py-4">
            <h2>
                <button
                    onClick={onClick}
                    className="flex justify-between items-center w-full text-left font-semibold text-slate-800"
                    aria-expanded={isOpen}
                >
                    <span>{faq.question}</span>
                    <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} />
                </button>
            </h2>
            <div
                 className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <p className="pt-2 text-slate-600">
                        {faq.answer}
                    </p>
                </div>
            </div>
        </div>
    )
}


export const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-800 mb-6 border-b pb-4">Preguntas Frecuentes</h1>
            
            <div className="space-y-2">
                {faqs.map((faq, index) => (
                    <FaqItem 
                        key={index} 
                        faq={faq}
                        isOpen={openIndex === index}
                        onClick={() => handleToggle(index)}
                    />
                ))}
            </div>
        </div>
    );
};