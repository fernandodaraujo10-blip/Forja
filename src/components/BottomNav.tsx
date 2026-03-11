import React from 'react';
import { LayoutDashboard, ListTodo, TrendingUp, Target, Zap } from 'lucide-react';
import { ModuleId } from '../types/common.types';

interface BottomNavProps {
  activeModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
}

interface NavItem {
  id: ModuleId;
  label: string;
  icon: React.ElementType;
  isCentral?: boolean;
}

export function BottomNav({ activeModule, onSelectModule }: BottomNavProps) {
  const navItems: NavItem[] = [
    { id: 'painel', label: 'Painel', icon: LayoutDashboard },
    { id: 'rotina', label: 'Rotina', icon: ListTodo },
    { id: 'demandas', label: 'Demandas', icon: Zap, isCentral: true },
    { id: 'evolucao', label: 'Evolução', icon: TrendingUp },
    { id: 'missoes', label: 'Missões', icon: Target },
  ];

  return (
    <div className="glass border-t border-white/5 pb-safe pt-3 px-2 flex justify-around items-end shrink-0 z-[1000] fixed bottom-0 left-0 right-0 max-w-md mx-auto rounded-t-[32px] shadow-2xl">
      {navItems.map((item) => {
        const isActive = activeModule === item.id;
        const Icon = item.icon;

        /* ── BOTÃO CENTRAL DEMANDAS ── */
        if (item.isCentral) {
          return (
            <button
              key={item.id}
              onClick={() => onSelectModule(item.id)}
              className="native-active flex flex-col items-center relative"
              style={{ transform: 'translateY(-14px)' }}
            >
              <div
                className={`
                  w-[60px] h-[60px] rounded-full flex items-center justify-center
                  shadow-[0_8px_24px_rgba(212,175,55,0.45)]
                  transition-all duration-300
                  ${isActive
                    ? 'bg-[var(--ft-gold)] scale-110 shadow-[0_8px_32px_rgba(212,175,55,0.65)]'
                    : 'bg-[var(--ft-gold)]/80 scale-100'
                  }
                `}
              >
                <Icon size={28} strokeWidth={2.5} className="text-[var(--ft-dark-choco)]" />
              </div>
              <span
                className={`text-[9px] font-black tracking-[0.15em] uppercase mt-2 transition-all duration-300 ${isActive ? 'text-[var(--ft-gold)]' : 'text-[var(--ft-text)]/50'
                  }`}
              >
                {item.label}
              </span>
            </button>
          );
        }

        /* ── BOTÕES NORMAIS ── */
        return (
          <button
            key={item.id}
            onClick={() => onSelectModule(item.id)}
            className={`native-active flex flex-col items-center p-2 min-w-[60px] transition-all duration-300 ${isActive
                ? 'text-[var(--ft-gold)] scale-105'
                : 'text-[var(--ft-text)]/30 hover:text-[var(--ft-text)]'
              }`}
          >
            <div
              className={`p-2 rounded-2xl transition-all duration-300 ${isActive ? 'bg-[var(--ft-gold)]/10 shadow-[0_0_20px_rgba(212,175,55,0.15)]' : ''
                }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span
              className={`text-[9px] font-black tracking-[0.2em] uppercase mt-1 transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-30'
                }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
