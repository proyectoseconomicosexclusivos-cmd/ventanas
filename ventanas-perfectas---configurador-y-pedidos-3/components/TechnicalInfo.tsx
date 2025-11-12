import React from 'react';

export const TechnicalInfo: React.FC = () => {
    return (
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-800 mb-4 border-b pb-4">Resumen Técnico de Sistemas</h1>

            <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold mt-6">1. Sistemas de Ventanas PVC (VEKA AG)</h2>
                
                <h3 className="font-semibold">Modelos Principales:</h3>
                <ul>
                    <li><strong>VEKA 70mm AD (Softline, Topline, Schwingline)</strong> – Profundidad de marco de 70 mm con sellado de impacto.</li>
                    <li><strong>Softline 70 y Softline 82 AD+MD</strong> – Certificados para ventanas y puertas exteriores peatonales.</li>
                </ul>

                <h3 className="font-semibold">Tipos de Construcción:</h3>
                <ul>
                    <li><strong>Tipo 1.1:</strong> Ventanas abatibles, oscilobatientes, basculantes, puertas y fijos (individuales o dobles con parteluz fijo).</li>
                    <li><strong>Tipo 1.2:</strong> Ventanas y puertas dobles con parteluz dummy (simulado) o abatible.</li>
                </ul>
                <p><strong>Material del Marco:</strong> PVC-U conforme a RAL-GZ 716 (Sección I, Parte 1/4).</p>

                <h3 className="font-semibold">Características Técnicas y Rendimiento (según EN 14351-1 y RAL-GZ 716):</h3>
                <div className="overflow-x-auto">
                    <table className="w-full my-4">
                        <thead className="bg-slate-50">
                            <tr><th className="px-4 py-2 text-left font-semibold">Característica</th><th className="px-4 py-2 text-left font-semibold">Valor</th></tr>
                        </thead>
                        <tbody>
                            <tr className="border-t">
                                <td className="px-4 py-2">Fuerzas de Operación</td><td className="px-4 py-2">Clase 1 (fácil manejo).</td>
                            </tr>
                            <tr className="border-t">
                                <td className="px-4 py-2">Permeabilidad al Aire</td><td className="px-4 py-2">Clase 4 (alta estanqueidad).</td>
                            </tr>
                            <tr className="border-t">
                                <td className="px-4 py-2">Resistencia al Viento</td><td className="px-4 py-2">Hasta C5/B5 (alta resistencia).</td>
                            </tr>
                            <tr className="border-t">
                                <td className="px-4 py-2">Estanqueidad al Agua</td><td className="px-4 py-2">Hasta 9A (protección contra lluvia intensa).</td>
                            </tr>
                            <tr className="border-t">
                                <td className="px-4 py-2">Aislamiento Acústico</td><td className="px-4 py-2">Hasta Rw (C;Ctr) 44 (-2;-6) dB.</td>
                            </tr>
                             <tr className="border-t">
                                <td className="px-4 py-2">Resistencia al Robo</td><td className="px-4 py-2">Hasta WK 2 (RC 2).</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h3 className="font-semibold">Certificaciones:</h3>
                <ul>
                    <li>RAL System Passport No. 14-000396-PR05.</li>
                    <li>Certificado ift No. 189-9016021-1-1 para fabricante "Vikonenko" GmbH (Ucrania), válido hasta 22.09.2027.</li>
                    <li>Control de producción en fábrica (FPC) con inspecciones por ift-Zert.</li>
                </ul>

                 <h3 className="font-semibold">Beneficios:</h3>
                <ul>
                    <li>Alta eficiencia energética (reduce pérdidas térmicas).</li>
                    <li>Durabilidad y resistencia a la intemperie.</li>
                    <li>Cumple con Reglamento de Productos de Construcción (CPR) para Declaración de Prestaciones.</li>
                </ul>

                <h2 className="text-2xl font-bold mt-8">2. Sistemas de Persianas Enrollables Adaptativas (Aluprof)</h2>
                <p>Sistemas adaptativos para edificios existentes, sin alterar la estructura. Fabricados en chapa de alta calidad, resistentes a abrasión y condiciones climáticas.</p>
                <h3 className="font-semibold">Perfiles Disponibles:</h3>
                <ul>
                    <li>Aluminio con Espuma de Poliuretano.</li>
                    <li>Extrudidos (PE) para mayor resistencia.</li>
                    <li>PVC (PT) para opciones económicas.</li>
                </ul>
                 <h3 className="font-semibold">Accionamientos:</h3>
                <p>Manuales (manivelas, cintas) y eléctricos (motores, mandos a distancia, control inteligente).</p>
                 <h3 className="font-semibold">Beneficios:</h3>
                 <ul>
                    <li>Fácil instalación no invasiva.</li>
                    <li>Aislamiento acústico y térmico superior (reduce costos de calefacción hasta un 30%).</li>
                    <li>Protección contra sol, ruido, insectos (sistema Moskito) y robos.</li>
                </ul>

                <h2 className="text-2xl font-bold mt-8">3. Sistemas de Persianas Enrollables Superpuestas (Aluprof)</h2>
                 <p>Sistemas superpuestos para integración en ventanas durante la fabricación, ofreciendo un aislamiento térmico mejorado.</p>
                <h3 className="font-semibold">Características:</h3>
                <ul>
                    <li><strong>Aislamiento Térmico:</strong> Coeficiente Usb de 0,59-0,66 W/(m²K) (probado por IFT Rosenheim).</li>
                    <li><strong>Estabilidad:</strong> Refuerzos de acero para persianas anchas.</li>
                    <li><strong>Instalación:</strong> Versátil (sin empotrar, parcial o totalmente integrada).</li>
                </ul>
                 <h3 className="font-semibold">Beneficios:</h3>
                 <ul>
                    <li>Ideal para proyectos complejos por su alta rigidez.</li>
                    <li>Mejora estética y eficiencia energética.</li>
                </ul>
            </div>
        </div>
    );
};