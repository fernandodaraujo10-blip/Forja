import React from 'react';
import { Shield } from 'lucide-react';

interface WelcomeScreenProps {
  onEnter: () => void;
}

export function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-[var(--ft-bg)] flex flex-col items-center justify-center p-6 relative overflow-hidden max-w-md mx-auto shadow-2xl">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--ft-gold)]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex-1 flex flex-col items-center justify-center z-10 w-full max-w-md">
        <div className="w-20 h-20 border border-[var(--ft-gold)]/30 rounded-[32px] flex items-center justify-center mb-8 bg-[var(--ft-surface)] shadow-2xl shadow-[var(--ft-gold)]/10">
          <Shield size={40} className="text-[var(--ft-gold)]" strokeWidth={1.5} />
        </div>

        <h1 className="text-5xl font-black tracking-tighter text-[var(--ft-text)] mb-2 uppercase">Forja</h1>
        <p className="text-[var(--ft-gold)] tracking-[0.3em] text-xs font-bold uppercase mb-12">Elite Layout • FerTaise</p>

        <div className="text-center mb-16">
          <p className="text-xl text-[var(--ft-text)] font-medium tracking-tight leading-tight italic">
            "A excelência não é um ato, mas um hábito."
          </p>
        </div>

        <div className="w-full space-y-4">
          <button
            onClick={onEnter}
            className="native-active w-full bg-gradient-to-r from-[var(--ft-gold)] to-[var(--ft-hazelnut)] text-[var(--ft-dark-choco)] font-bold uppercase tracking-widest py-5 rounded-[24px] shadow-lg shadow-[var(--ft-gold)]/20"
          >
            Entrar no App
          </button>
          <button className="native-active w-full bg-transparent border border-[var(--ft-border)] text-[var(--ft-text)] font-bold uppercase tracking-widest py-5 rounded-[24px]">
            Explorar
          </button>
        </div>
      </div>
    </div>
  );
}
