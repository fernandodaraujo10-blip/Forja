import React from 'react';
import { Target, Droplets, Flame, Utensils, Moon } from 'lucide-react';

export function DashboardScreen() {
  return (
    <div className="p-6 space-y-8 pb-32">
      {/* Header / Greeting */}
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-[var(--ft-text)] tracking-tighter">Comandante.</h2>
        <p className="text-[var(--ft-gold)] text-xs font-bold uppercase tracking-widest opacity-80">Padrão Elite • Dia de Execução</p>
      </div>

      {/* Motivational Card - Glass */}
      <div className="glass rounded-[32px] p-6 relative overflow-hidden shadow-2xl shadow-black/40">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[var(--ft-gold)] to-[var(--ft-hazelnut)]" />
        <p className="text-[var(--ft-text)] font-medium italic text-lg leading-snug">
          "Seu progresso é construído nas pequenas execuções. Disciplina acima da motivação."
        </p>
      </div>

      {/* Progress Circle & Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass rounded-[32px] p-6 flex flex-col items-center justify-center shadow-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--ft-gold)]/5 to-transparent pointer-events-none" />
          <div className="relative w-28 h-28 flex items-center justify-center mb-3">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-white/5"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-[var(--ft-gold)]"
                strokeDasharray="75, 100"
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute text-2xl font-black text-[var(--ft-text)]">75%</div>
          </div>
          <span className="text-[10px] text-[var(--ft-gold)] uppercase tracking-[0.2em] font-black">Progresso Geral</span>
        </div>

        <div className="space-y-4">
          <div className="glass rounded-[32px] p-4 flex items-center gap-4 transition-all native-active">
            <div className="w-12 h-12 rounded-2xl bg-[var(--ft-gold)]/10 flex items-center justify-center text-[var(--ft-gold)] shadow-inner">
              <Target size={24} />
            </div>
            <div>
              <p className="text-[10px] text-[var(--ft-gold)] font-bold uppercase tracking-widest">Missão</p>
              <p className="text-sm font-black text-[var(--ft-text)]">Reunião Q3</p>
            </div>
          </div>
          <div className="glass rounded-[32px] p-4 flex items-center gap-4 transition-all native-active">
            <div className="w-12 h-12 rounded-2xl bg-[var(--ft-hazelnut)]/10 flex items-center justify-center text-[var(--ft-hazelnut)] shadow-inner">
              <Flame size={24} />
            </div>
            <div>
              <p className="text-[10px] text-[var(--ft-hazelnut)] font-bold uppercase tracking-widest">Ritual</p>
              <p className="text-sm font-black text-[var(--ft-text)]">4/6 Hábitos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Metrics */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Droplets, val: "1.2L", label: "Água", color: "text-blue-400" },
          { icon: Utensils, val: "120g", label: "Proteína", color: "text-[var(--ft-gold)]" },
          { icon: Moon, val: "6h 45m", label: "Sono", color: "text-indigo-400" }
        ].map((m, i) => (
          <div key={i} className="glass rounded-[28px] p-4 flex flex-col items-center text-center shadow-lg native-active">
            <m.icon size={20} className={`${m.color} mb-2`} />
            <span className="text-sm font-black text-[var(--ft-text)]">{m.val}</span>
            <span className="text-[9px] text-[var(--ft-gold)] font-bold uppercase mt-1 tracking-tighter">{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
