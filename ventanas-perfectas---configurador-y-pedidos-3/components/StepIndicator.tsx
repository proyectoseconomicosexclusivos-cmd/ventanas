
import React from 'react';
import { AppStep } from '../types';
import { ConfigIcon } from './icons/ConfigIcon';
import { CheckoutIcon } from './icons/CheckoutIcon';
import { InvoiceIcon } from './icons/InvoiceIcon';
import { CheckIcon } from './icons/CheckIcon';

interface StepIndicatorProps {
    currentStep: AppStep;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
    const steps = Object.values(AppStep);
    const currentStepIndex = steps.indexOf(currentStep);

    const getIcon = (step: AppStep) => {
        switch(step) {
            case AppStep.Configure: return <ConfigIcon className="w-6 h-6"/>;
            case AppStep.Checkout: return <CheckoutIcon className="w-6 h-6"/>;
            case AppStep.Invoice: return <InvoiceIcon className="w-6 h-6"/>;
            case AppStep.Confirmation: return <CheckIcon className="w-6 h-6"/>;
        }
    }

    return (
        <nav aria-label="Progress">
            <ol role="list" className="flex items-center">
                {steps.map((step, stepIdx) => (
                    <li key={step} className={`relative ${stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''} flex-1`}>
                        {stepIdx < currentStepIndex ? (
                            <>
                                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                    <div className="h-0.5 w-full bg-blue-600" />
                                </div>
                                <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700">
                                   <div className="text-white">{getIcon(step)}</div>
                                </div>
                            </>
                        ) : stepIdx === currentStepIndex ? (
                            <>
                                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                    <div className="h-0.5 w-full bg-slate-200" />
                                </div>
                                <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-blue-600 bg-white" aria-current="step">
                                    <span className="text-blue-600">{getIcon(step)}</span>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                    <div className="h-0.5 w-full bg-slate-200" />
                                </div>
                                <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-300 bg-white">
                                   <span className="text-slate-400">{getIcon(step)}</span>
                                </div>
                            </>
                        )}
                         <div className="absolute -bottom-7 text-center w-full">
                            <p className={`text-xs ${stepIdx <= currentStepIndex ? 'text-blue-600 font-semibold' : 'text-slate-500'}`}>{step}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </nav>
    );
};
