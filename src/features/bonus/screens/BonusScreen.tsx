import React from 'react';
import { Gift, Zap, Shield, FileText } from 'lucide-react';

export function BonusScreen() {
  return (
    <div className="p-5 space-y-6 pb-24">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide">Bônus.</h2>
        <p className="text-[var(--color-forja-text-muted)] text-sm">Materiais extras e desafios.</p>
      </div>

      {/* Desafios */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-2">Desafios</h3>
        <div className="bg-gradient-to-r from-[var(--color-forja-gold)] to-[var(--color-forja-bronze)] p-5 rounded-2xl shadow-lg shadow-[var(--color-forja-gold)]/10 cursor-pointer hover:opacity-90 transition-opacity">
          <div className="flex items-center gap-3 mb-2">
            <Zap size={24} className="text-[var(--color-forja-bg)]" />
            <h3 className="text-lg font-bold text-[var(--color-forja-bg)] uppercase tracking-wide">7 Dias de Disciplina</h3>
          </div>
          <p className="text-[var(--color-forja-bg)]/80 text-sm font-medium">Reinicie seu padrão de execução em uma semana de foco total.</p>
        </div>
        <div className="bg-[var(--color-forja-card)] p-5 rounded-2xl border border-[var(--color-forja-border)] cursor-pointer hover:border-[var(--color-forja-gold)]/50 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <Shield size={24} className="text-[var(--color-forja-text)]" />
            <h3 className="text-lg font-bold text-[var(--color-forja-text)] uppercase tracking-wide">21 Dias de Constância</h3>
          </div>
          <p className="text-[var(--color-forja-text-muted)] text-sm">Construa hábitos inquebráveis.</p>
        </div>
      </div>

      {/* Conteúdos Premium */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-2">Conteúdos Premium</h3>
        {[
          { title: 'Guia de Rotina Matinal', desc: 'Estrutura passo a passo' },
          { title: 'Organização Financeira', desc: 'Planilha e método' },
          { title: 'Treino Base', desc: 'Ficha de adaptação' },
        ].map((item, i) => (
          <div key={i} className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-border)] flex items-center justify-between group cursor-pointer hover:border-[var(--color-forja-gold)]/30 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-forja-surface)] flex items-center justify-center text-[var(--color-forja-gold)]">
                <FileText size={20} />
              </div>
              <div>
                <p className="font-semibold text-[var(--color-forja-text)]">{item.title}</p>
                <p className="text-xs text-[var(--color-forja-text-muted)] mt-0.5">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
