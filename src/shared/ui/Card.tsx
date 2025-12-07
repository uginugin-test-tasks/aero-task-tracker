import { type PropsWithChildren } from 'react';

type CardProps = PropsWithChildren<{
    className?: string;
}>

export const Card = ({ children, className = '' }: CardProps) => {
    return (
        <div
            className={`bg-slate-800 rounded-lg shadow-md hover:shadow-lg border border-gray-700 p-4 sm:p-5 md:p-6 transition-shadow ${className}`}
        >
            {children}
        </div>
    );
};
