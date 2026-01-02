import React from 'react';
import { cn } from '../../lib/utils';

export const Card = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <div className={cn("bg-surface rounded-2xl shadow-sm border border-slate-100 p-6", className)}>
            {children}
        </div>
    );
};
