'use client';

import { type PropsWithChildren } from 'react';

type ModalProps = PropsWithChildren<{
    isOpen: boolean;
    onClose: () => void;
    title: string;
    size?: 'sm' | 'md' | 'lg';
}>

export const Modal = ({
    isOpen,
    onClose,
    title,
    children,
    size = 'md',
}: ModalProps) => {
    if (!isOpen) return null;

    const sizeClass = {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
    }[size];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                className="absolute inset-0 bg-black/70 transition-opacity"
                onClick={onClose}
            />

            <div
                className={`relative bg-slate-800 rounded-lg shadow-2xl p-6 sm:p-8 ${sizeClass} w-full mx-4`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl sm:text-2xl font-bold text-white">{title}</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-200 text-2xl leading-none transition-colors"
                    >
                        ×
                    </button>
                </div>

                <div>{children}</div>
            </div>
        </div>
    );
};
