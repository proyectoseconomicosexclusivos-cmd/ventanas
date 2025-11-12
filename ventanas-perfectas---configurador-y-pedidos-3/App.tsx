import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StepIndicator } from './components/StepIndicator';
import { WindowConfigurator } from './components/WindowConfigurator';
import { OrderSummary } from './components/OrderSummary';
import { CheckoutForm } from './components/CheckoutForm';
import { Invoice } from './components/Invoice';
import { PaymentConfirmation } from './components/PaymentConfirmation';
import { TechnicalInfo } from './components/TechnicalInfo';
import { FAQ } from './components/FAQ';
import { ChatBubble } from './components/ChatBubble';
import { AIChatWindow } from './components/AIChatWindow';
import { AppStep, CartItem, OrderDetails, AppView } from './types';
import { VAT_RATE } from './constants';
import { Navigation } from './components/Navigation';

const App: React.FC = () => {
    const [view, setView] = useState<AppView>(AppView.Configurator);
    const [step, setStep] = useState<AppStep>(AppStep.Configure);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
    const [isChatOpen, setIsChatOpen] = useState(false);

    const totalCost = useMemo(() => {
        return cart.reduce((total, item) => total + item.price, 0);
    }, [cart]);

    const handleAddToCart = (item: CartItem) => {
        setCart(prevCart => [...prevCart, { ...item, id: Date.now() + Math.random() }]);
    };
    
    const handleRemoveFromCart = (id: number) => {
        setCart(prevCart => prevCart.filter(item => item.id !== id));
    };

    const handleProceedToCheckout = () => {
        if (cart.length > 0) {
            setStep(AppStep.Checkout);
        } else {
            alert('Añade al menos una ventana a tu pedido para continuar.');
        }
    };
    
    const handlePlaceOrder = (details: Omit<OrderDetails, 'items' | 'totalCost' | 'orderNumber' | 'orderDate' | 'subtotal' | 'vatAmount'>) => {
        const subtotal = totalCost / (1 + VAT_RATE);
        const vatAmount = totalCost - subtotal;
        
        const finalOrder: OrderDetails = {
            ...details,
            items: cart,
            totalCost: totalCost,
            subtotal: subtotal,
            vatAmount: vatAmount,
            orderNumber: `VP-${Math.floor(1000 + Math.random() * 9000)}`,
            orderDate: new Date().toLocaleDateString('es-ES'),
        };
        setOrderDetails(finalOrder);
        setStep(AppStep.Invoice);
    };

    const handleConfirmPayment = () => {
        setStep(AppStep.Confirmation);
    };
    
    const handleStartNewOrder = () => {
        setCart([]);
        setOrderDetails(null);
        setStep(AppStep.Configure);
        setView(AppView.Configurator);
    };

    const renderStep = () => {
        switch (step) {
            case AppStep.Configure:
                return (
                    <div>
                        <WindowConfigurator onAddToCart={handleAddToCart} />
                        <OrderSummary cart={cart} onRemoveItem={handleRemoveFromCart} onProceed={handleProceedToCheckout} />
                    </div>
                );
            case AppStep.Checkout:
                return <CheckoutForm onPlaceOrder={handlePlaceOrder} onBack={() => setStep(AppStep.Configure)} />;
            case AppStep.Invoice:
                return orderDetails && <Invoice order={orderDetails} onConfirmPayment={handleConfirmPayment} />;
            case AppStep.Confirmation:
                return orderDetails && <PaymentConfirmation orderNumber={orderDetails.orderNumber} onNewOrder={handleStartNewOrder} />;
            default:
                return <div>Error: Paso desconocido.</div>;
        }
    };

    const renderView = () => {
        switch(view) {
            case AppView.TechnicalInfo:
                return <TechnicalInfo />;
            case AppView.FAQ:
                return <FAQ />;
            case AppView.Configurator:
            default:
                return (
                    <>
                        {step !== AppStep.Confirmation && <StepIndicator currentStep={step} />}
                        <div className="mt-8">
                            {renderStep()}
                        </div>
                    </>
                );
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-100">
            <Header />
            <Navigation currentView={view} setView={setView} />
            <main className="flex-grow container mx-auto px-4 py-8">
                {renderView()}
            </main>
            <Footer />
            <ChatBubble onClick={() => setIsChatOpen(true)} />
            {isChatOpen && <AIChatWindow onClose={() => setIsChatOpen(false)} />}
        </div>
    );
};

export default App;