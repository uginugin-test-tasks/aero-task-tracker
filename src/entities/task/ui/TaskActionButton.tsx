import type { ButtonHTMLAttributes } from "react";

type Variant = 'primary' | 'success' | 'danger';

type TaskActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    icon: string;
    variant?: Variant;
};

const variantStyles: Record<Variant, string> = {
    primary: 'hover:bg-blue-900/30',
    success: 'text-green-400 hover:bg-green-900/30',
    danger: 'text-red-400 hover:bg-red-900/30',
};

const disabledStyles = 'opacity-50 cursor-not-allowed hover:scale-100';

export const TaskActionButton = ({ icon, title, onClick, variant = 'primary', disabled = false }: TaskActionButtonProps) => {
    return (
        <button
            onClick={onClick}
            title={title}
            disabled={disabled}
            className={`w-10 h-10 sm:w-9 sm:h-9 text-lg sm:text-xl flex items-center justify-center hover:scale-110 transition-transform hover:drop-shadow-md rounded-lg ${disabled ? disabledStyles : `cursor-pointer ${variantStyles[variant]}`}`}
        >
            {icon}
        </button>
    );
};
