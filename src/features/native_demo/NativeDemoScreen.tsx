import React, { useState } from 'react';
import { SafeContainer } from '../../../.agent/.skill/layout-skill/resources/components/SafeContainer';
import { NativeHeader } from '../../../.agent/.skill/layout-skill/resources/components/NativeHeader';
import { BottomSheet } from '../../../.agent/.skill/layout-skill/resources/components/BottomSheet';
import { Menu, Bell, User, ChevronRight, Share2, Info } from 'lucide-react';

export function NativeDemoScreen() {
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    return (
        <SafeContainer className="bg-[#0b0806]">
            <NativeHeader
                title="App Moderno"
                className="glass border-none"
                leftAction={<button className="native-active p-2"><Menu size={24} /></button>}
                rightAction={<button className="native-active p-2"><Bell size={24} /></button>}
            />

            <div className="flex-1 p-6 space-y-8 overflow-y-auto no-scrollbar">
                {/* Profile Section - Glassmorphism */}
                <div className="glass p-6 rounded-[32px] flex items-center gap-4 shadow-2xl shadow-black/40">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[var(--ft-gold)] to-[var(--ft-hazelnut)] flex items-center justify-center text-2xl font-black text-[var(--ft-dark-choco)] shadow-xl">
                        CM
                    </div>
                    <div>
                        <h2 className="text-xl font-black tracking-tight">Comandante</h2>
                        <p className="text-xs font-bold uppercase tracking-widest text-[var(--ft-gold)]">Nível 42 • Forjador Elite</p>
                    </div>
                </div>

                {/* Action Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => setIsSheetOpen(true)}
                        className="native-active glass p-6 rounded-[32px] flex flex-col items-center justify-center gap-3 active:scale-95 transition-all"
                    >
                        <Share2 size={28} className="text-[var(--ft-gold)]" />
                        <span className="font-black text-xs uppercase tracking-tighter">Glass Sheet</span>
                    </button>
                    <div className="glass p-6 rounded-[32px] flex flex-col items-center justify-center gap-3">
                        <User size={28} className="text-[var(--ft-gold)]" />
                        <span className="font-black text-xs uppercase tracking-tighter">Bio Perfil</span>
                    </div>
                </div>

                {/* Native List */}
                <div className="space-y-4">
                    <h3 className="px-2 text-xs font-bold uppercase tracking-widest text-[var(--color-forja-text-muted)]">Configurações</h3>
                    <div className="bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-[24px] overflow-hidden">
                        <button className="native-active w-full flex items-center justify-between p-4 border-b border-[var(--color-forja-border)]">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg"><Info size={20} /></div>
                                <span className="font-medium">Sobre o App</span>
                            </div>
                            <ChevronRight size={20} className="text-[var(--color-forja-text-muted)]" />
                        </button>
                        <button className="native-active w-full flex items-center justify-between p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-purple-500/20 text-purple-400 rounded-lg"><User size={20} /></div>
                                <span className="font-medium">Sincronização</span>
                            </div>
                            <ChevronRight size={20} className="text-[var(--color-forja-text-muted)]" />
                        </button>
                    </div>
                </div>
            </div>

            <BottomSheet
                isOpen={isSheetOpen}
                onClose={() => setIsSheetOpen(false)}
                title="Opções Nativas"
            >
                <div className="space-y-4">
                    <p className="text-[var(--color-forja-text-muted)] leading-relaxed">
                        Este BottomSheet simula o comportamento de um sistema operacional real, com blur no fundo e scroll inercial.
                    </p>
                    <button className="native-active w-full py-4 bg-[var(--color-forja-gold)] text-black font-bold rounded-2xl">
                        Confirmar Ação
                    </button>
                    <button
                        onClick={() => setIsSheetOpen(false)}
                        className="native-active w-full py-4 bg-[var(--color-forja-card)] text-[var(--color-forja-text)] font-bold rounded-2xl"
                    >
                        Cancelar
                    </button>
                </div>
            </BottomSheet>
        </SafeContainer>
    );
}
