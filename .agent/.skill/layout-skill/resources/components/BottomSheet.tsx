import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
}

/**
 * Painel deslizante inferior inspirado no iOS/Android nativo
 */
export const BottomSheet: React.FC<BottomSheetProps> = ({ isOpen, onClose, title, children }) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setMounted(true);
            document.body.style.overflow = 'hidden';
        } else {
            setTimeout(() => setMounted(false), 300);
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    if (!mounted && !isOpen) return null;

    return (
        <div className={`fixed inset-0 z-[100] flex flex-col justify-end transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Sheet */}
            <div className={`
        relative bg-[var(--color-forja-surface)] border-t border-[var(--color-forja-border)]
        rounded-t-[32px] p-6 pb-[env(safe-area-inset-bottom,24px)]
        transition-transform duration-300 ease-out shadow-2xl
        ${isOpen ? 'translate-y-0' : 'translate-y-full'}
      `}>
                {/* Handle bar */}
                <div className="flex justify-center mb-4">
                    <div className="w-12 h-1.5 bg-[var(--color-forja-border)] rounded-full opacity-50" />
                </div>

                {/* Header */}
                {(title || onClose) && (
                    <div className="flex justify-between items-center mb-6">
                        {title && <h3 className="text-xl font-bold text-[var(--color-forja-text)]">{title}</h3>}
                        <button
                            onClick={onClose}
                            className="p-2 bg-[var(--color-forja-card)] rounded-full text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)] transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>
                )}

                <div className="max-h-[70vh] overflow-y-auto custom-scrollbar">
                    {children}
                </div>
            </div>
        </div>
    );
};
