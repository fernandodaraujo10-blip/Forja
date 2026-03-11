import React, { useState, useEffect } from 'react';
import { Download, CheckCircle, Smartphone } from 'lucide-react';

/**
 * InstallApp – Gerencia o prompt de instalação do PWA.
 *
 * Estados:
 *  - isInstalled: detectado via window.matchMedia standalone ou evento appinstalled
 *  - isInstallable: evento beforeinstallprompt capturado e disponível
 *  - isLoading: aguardando resposta do usuário após prompt
 */
export const InstallApp: React.FC = () => {
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
    const [isInstallable, setIsInstallable] = useState(false);
    const [isInstalled, setIsInstalled] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        // Detecta se já está rodando em modo standalone (já instalado)
        const standaloneQuery = window.matchMedia('(display-mode: standalone)');
        if (standaloneQuery.matches || (navigator as any).standalone === true) {
            setIsInstalled(true);
        }

        const handleBeforeInstall = (e: Event) => {
            e.preventDefault();
            setDeferredPrompt(e);
            setIsInstallable(true);
        };

        const handleAppInstalled = () => {
            setIsInstalled(true);
            setIsInstallable(false);
            setDeferredPrompt(null);
            console.log('[PWA] App instalado com sucesso!');
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstall);
        window.addEventListener('appinstalled', handleAppInstalled);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
            window.removeEventListener('appinstalled', handleAppInstalled);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        setIsLoading(true);

        try {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            console.log(`[PWA] Usuário escolheu: ${outcome}`);

            if (outcome === 'accepted') {
                setIsInstalled(true);
            }
        } finally {
            setDeferredPrompt(null);
            setIsInstallable(false);
            setIsLoading(false);
        }
    };

    // Estado: Já instalado
    if (isInstalled) {
        return (
            <div className="w-full flex items-center gap-3 p-4 rounded-2xl bg-[var(--ft-gold)]/10 border border-[var(--ft-gold)]/20">
                <div className="p-2 bg-[var(--ft-gold)]/20 text-[var(--ft-gold)] rounded-xl">
                    <CheckCircle size={22} />
                </div>
                <div className="text-left">
                    <p className="font-bold text-[var(--ft-text)]">App Instalado</p>
                    <p className="text-xs text-[var(--ft-text-muted)]">Rodando como app nativo</p>
                </div>
            </div>
        );
    }

    return (
        <button
            onClick={handleInstallClick}
            disabled={!isInstallable || isLoading}
            className={`native-active w-full flex items-center justify-between p-4 rounded-2xl transition-all
        ${isInstallable
                    ? 'bg-gradient-to-r from-[var(--ft-gold)]/10 to-[var(--ft-hazelnut)]/10 border border-[var(--ft-gold)]/30 hover:border-[var(--ft-gold)]/60 cursor-pointer'
                    : 'opacity-50 grayscale cursor-not-allowed border border-[var(--ft-border)]'
                }`}
        >
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl transition-all ${isLoading ? 'animate-pulse' : ''} bg-[var(--ft-gold)]/20 text-[var(--ft-gold)]`}>
                    {isLoading
                        ? <Smartphone size={22} className="animate-bounce" />
                        : <Download size={22} />
                    }
                </div>
                <div className="text-left">
                    <p className="font-bold text-[var(--ft-text)]">
                        {isLoading ? 'Aguardando...' : 'Instalar Aplicativo'}
                    </p>
                    <p className="text-xs text-[var(--ft-text-muted)]">
                        {isInstallable ? 'Adicionar à tela inicial' : 'Não disponível neste navegador'}
                    </p>
                </div>
            </div>
            {isInstallable && !isLoading && (
                <span className="text-[10px] font-black uppercase text-[var(--ft-gold)] tracking-widest">
                    Instalar
                </span>
            )}
        </button>
    );
};
