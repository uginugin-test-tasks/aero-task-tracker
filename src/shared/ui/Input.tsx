import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    label?: string;
};

export const Input = ({ label, className = '', ...props }: InputProps) => {
    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label className="text-sm font-medium text-gray-300">
                    {label}
                </label>
            )}
            <input
                className={`w-full px-3 py-2 border rounded-lg transition-colors text-sm sm:text-base bg-slate-700 text-white border-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${className}`}
                {...props}
            />
        </div>
    );
};
