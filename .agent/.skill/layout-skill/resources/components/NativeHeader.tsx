import React from 'react';

interface NativeHeaderProps {
    title: string;
    leftAction?: React.ReactNode;
    rightAction?: React.ReactNode;
    className?: string;
}

/**
 * Cabeçalho centralizado seguindo padrões de design mobile
 */
export const NativeHeader: React.FC<NativeHeaderProps> = ({ title, leftAction, rightAction, className = '' }) => {
    return (
        <header className={`
      h-16 shrink-0 flex items-center justify-between px-4
      bg-[var(--color-forja-surface)] border-b border-[var(--color-forja-border)]
      sticky top-0 z-40 ${className}
    `}>
            <div className="w-10 flex items-center justify-start">
                {leftAction}
            </div>

            <h1 className="flex-1 text-center font-bold text-lg tracking-tight text-[var(--color-forja-text)]">
                {title}
            </h1>

            <div className="w-10 flex items-center justify-end">
                {rightAction}
            </div>
        </header>
    );
};
