import type { ReactNode } from "react";
import { badgeVariantStyles, BADGE_VARIANT } from "./constants";

type BadgeProps = {
    children: ReactNode;
    variant?: BADGE_VARIANT;
    className?: string;
};

export const Badge = ({ children, variant = BADGE_VARIANT.DEFAULT, className = '' }: BadgeProps) => {
    return (
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold transition-colors ${badgeVariantStyles[variant]} ${className}`}>
            {children}
        </span>
    );
};
