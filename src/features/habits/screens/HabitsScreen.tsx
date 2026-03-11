import React from 'react';
import { Plus, CheckCircle2, Circle, TrendingUp } from 'lucide-react';

export function HabitsScreen() {
  const habits = [
    { id: 1, name: 'Acordar às 05:00', frequency: 'Diário', streak: 12, done: true },
    { id: 2, name: 'Treino de Força', frequency: '5x/semana', streak: 4, done: true },
    { id: 3, name: 'Leitura (20m)', frequency: 'Diário', streak: 8, done: false },
    { id: 4, name: 'Sem Açúcar', frequency: 'Diário', streak: 15, done: true },
  ];

  return (
    <div className="p-5 space-y-6 pb-24 h-full flex flex-col">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide">Hábitos.</h2>
          <p className="text-[var(--color-forja-text-muted)] text-sm">Construa sua identidade.</p>
        </div>
        <button className="w-10 h-10 bg-[var(--color-forja-card)] border border-[var(--color-forja-border)] rounded-xl flex items-center justify-center text-[var(--color-forja-gold)] hover:border-[var(--color-forja-gold)]/50 transition-colors">
          <Plus size={20} />
        </button>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-[var(--color-forja-card)] p-3 rounded-xl border border-[var(--color-forja-border)] flex flex-col items-center text-center">
          <span className="text-2xl font-bold text-[var(--color-forja-text)]">3/4</span>
          <span className="text-[10px] text-[var(--color-forja-text-muted)] uppercase tracking-wider mt-1">Hoje</span>
        </div>
        <div className="bg-[var(--color-forja-card)] p-3 rounded-xl border border-[var(--color-forja-border)] flex flex-col items-center text-center">
          <span className="text-2xl font-bold text-[var(--color-forja-gold)]">15</span>
          <span className="text-[10px] text-[var(--color-forja-text-muted)] uppercase tracking-wider mt-1">Maior Streak</span>
        </div>
        <div className="bg-[var(--color-forja-card)] p-3 rounded-xl border border-[var(--color-forja-border)] flex flex-col items-center text-center">
          <span className="text-2xl font-bold text-[var(--color-forja-success)]">85%</span>
          <span className="text-[10px] text-[var(--color-forja-text-muted)] uppercase tracking-wider mt-1">Semana</span>
        </div>
      </div>

      {/* Lista de Hábitos */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-2">Seus Hábitos</h3>
        {habits.map(habit => (
          <div key={habit.id} className={`p-4 rounded-xl border flex items-center justify-between transition-colors ${
            habit.done 
              ? 'bg-[var(--color-forja-success)]/10 border-[var(--color-forja-success)]/30' 
              : 'bg-[var(--color-forja-card)] border-[var(--color-forja-border)]'
          }`}>
            <div className="flex items-center gap-4">
              <button>
                {habit.done ? (
                  <CheckCircle2 size={24} className="text-[var(--color-forja-success)]" />
                ) : (
                  <Circle size={24} className="text-[var(--color-forja-text-muted)]" />
                )}
              </button>
              <div>
                <p className={`font-semibold ${habit.done ? 'text-[var(--color-forja-text-muted)]' : 'text-[var(--color-forja-text)]'}`}>
                  {habit.name}
                </p>
                <p className="text-xs text-[var(--color-forja-text-muted)] mt-0.5">{habit.frequency}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-[var(--color-forja-surface)] px-2 py-1 rounded-xl border border-[var(--color-forja-border)]">
              <TrendingUp size={14} className="text-[var(--color-forja-gold)]" />
              <span className="text-xs font-bold text-[var(--color-forja-gold)]">{habit.streak}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Score */}
      <div className="bg-gradient-to-br from-[var(--color-forja-card)] to-[var(--color-forja-surface)] p-5 rounded-2xl border border-[var(--color-forja-border)] mt-auto">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Score de Disciplina</span>
          <span className="text-xl font-bold text-[var(--color-forja-gold)]">A-</span>
        </div>
        <div className="h-2 w-full bg-[var(--color-forja-surface)] rounded-full overflow-hidden">
          <div className="h-full bg-[var(--color-forja-gold)] w-[85%] rounded-full" />
        </div>
      </div>
    </div>
  );
}
