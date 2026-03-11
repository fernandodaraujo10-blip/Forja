import React from 'react';
import { ModuleId } from '../../types/common.types';

export function PlaceholderScreen({ moduleId }: { moduleId: ModuleId }) {
  const titles: Record<string, string> = {
    habitos: 'Hábitos',
    financas: 'Finanças',
    base: 'Lar',
    nutricao: 'Nutrição',
    treino: 'Treino',
    imagem_pessoal: 'Aparência',
    estudo: 'Estudos',
    saude: 'Saúde',
    sono: 'Sono',
    hobbies: 'Hobbies',
    vicios: 'Vícios',
    viagens: 'Viagens',
    bonus: 'Bônus',
    perfil: 'Perfil',
    empresa: 'Empresa',
    palavra: 'Leitura da Palavra',
    oracao: 'Oração',
    jejum: 'Jejum',
    livros: 'Livros Espirituais'
  };

  return (
    <div className="p-5 space-y-6 pb-24 flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-16 h-16 border border-[var(--color-forja-gold)]/30 rounded-2xl flex items-center justify-center mb-4 bg-[var(--color-forja-card)]">
        <span className="text-[var(--color-forja-gold)] font-bold text-xl">F</span>
      </div>
      <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide uppercase">{titles[moduleId] || moduleId}</h2>
      <p className="text-[var(--color-forja-text-muted)] text-sm max-w-xs">
        Este módulo está em construção. A disciplina exige paciência.
      </p>
    </div>
  );
}
