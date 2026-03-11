import React from 'react';

interface SafeContainerProps {
    children: React.ReactNode;
    className?: string;
    disableTop?: boolean;
    disableBottom?: boolean;
}

/**
 * Container que respeita as Safe Areas (Notch, Home Indicator)
 */
export const SafeContainer: React.FC<SafeContainerProps> = ({
    children,
    className = '',
    disableTop = false,
    disableBottom = false
}) => {
    return (
        <div className={`
      flex flex-col min-h-screen w-full bg-[var(--color-forja-bg)]
      ${!disableTop ? 'pt-[env(safe-area-inset-top,0px)]' : ''}
      ${!disableBottom ? 'pb-[env(safe-area-inset-bottom,20px)]' : ''}
      ${className}
    `}>
            {children}
        </div>
    );
};
