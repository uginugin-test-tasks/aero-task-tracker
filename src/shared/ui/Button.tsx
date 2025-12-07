import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'sm' | 'md' | 'lg';
}

export const Button = ({
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...props
}: ButtonProps) => {
    const baseClass = 'font-medium rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800';

    const variantClass = {
        primary: 'bg-blue-700 text-white hover:bg-blue-600 active:bg-blue-800 focus:ring-blue-500 shadow-md hover:shadow-lg',
        secondary: 'bg-gray-700 text-white hover:bg-gray-600 active:bg-gray-800 focus:ring-gray-500 shadow-md hover:shadow-lg',
        danger: 'bg-red-700 text-white hover:bg-red-600 active:bg-red-800 focus:ring-red-500 shadow-md hover:shadow-lg',
    }[variant];

    const sizeClass = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg',
    }[size];

    return (
        <button className={`${baseClass} ${variantClass} ${sizeClass} ${className}`} {...props}>
            {children}
        </button>
    );
};
