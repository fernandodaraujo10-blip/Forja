import React, { useState } from 'react';
import {
  LayoutDashboard, ListTodo, TrendingUp, Target, User, DollarSign, Shield,
  Utensils, Dumbbell, UserCheck, BookOpen, HeartPulse,
  Moon, Gamepad2, ShieldAlert, Plane, Gift, X, Briefcase,
  ChevronDown, ChevronRight, Bookmark, Cross, Zap, Building2, Flame,
  BookMarked, Users, Heart, Sparkles, Globe
} from 'lucide-react';
import { ModuleId } from '../types/common.types';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
}

interface SubCategory {
  id?: ModuleId;
  label: string;
  icon: React.ElementType;
  items?: { id: ModuleId; label: string; icon: React.ElementType }[];
}

interface Category {
  label: string;
  icon: React.ElementType;
  subcategories: SubCategory[];
}

const menuStructure: Category[] = [
  {
    label: 'Vida',
    icon: Heart,
    subcategories: [
      {
        label: 'Saúde',
        icon: HeartPulse,
        items: [
          { id: 'treino', label: 'Treino', icon: Dumbbell },
          { id: 'nutricao', label: 'Nutrição', icon: Utensils },
          { id: 'sono', label: 'Sono', icon: Moon },
        ]
      },
      { id: 'imagem_pessoal', label: 'Aparência', icon: UserCheck },
      { id: 'base', label: 'Lar', icon: Shield },
    ]
  },
  {
    label: 'Performance',
    icon: Flame,
    subcategories: [
      { id: 'rotina', label: 'Rotina', icon: ListTodo },
      { id: 'missoes', label: 'Missões', icon: Target },
      { id: 'evolucao', label: 'Evolução', icon: TrendingUp },
    ]
  },
  {
    label: 'Gestão',
    icon: Briefcase,
    subcategories: [
      { id: 'trabalho', label: 'Trabalho', icon: Briefcase },
      { id: 'empresa', label: 'Empresa', icon: Building2 },
      { id: 'financas', label: 'Finanças', icon: DollarSign },
    ]
  },
  {
    label: 'Desenvolvimento',
    icon: BookMarked,
    subcategories: [
      { id: 'estudo', label: 'Estudos', icon: BookOpen },
    ]
  },
  {
    label: 'Vida Espiritual',
    icon: Cross,
    subcategories: [
      {
        label: 'Disciplinas Espirituais',
        icon: Bookmark,
        items: [
          { id: 'palavra', label: 'Leitura da Palavra', icon: Bookmark },
          { id: 'oracao', label: 'Oração', icon: Zap },
          { id: 'jejum', label: 'Jejum', icon: Flame },
          { id: 'livros', label: 'Livros Espirituais', icon: BookOpen },
        ]
      },
      {
        label: 'Santificação',
        icon: ShieldAlert,
        items: [
          { id: 'vicios', label: 'Vícios', icon: ShieldAlert },
        ]
      }
    ]
  },
  {
    label: 'Exploração',
    icon: Globe,
    subcategories: [
      { id: 'hobbies', label: 'Hobbies', icon: Gamepad2 },
      { id: 'viagens', label: 'Viagens', icon: Plane },
    ]
  }
];

export function Drawer({ isOpen, onClose, activeModule, onSelectModule }: DrawerProps) {
  const [expandedCats, setExpandedCats] = useState<string[]>(['Vida', 'Performance']);
  const [expandedSubs, setExpandedSubs] = useState<string[]>([]);

  const toggleCat = (label: string) => {
    setExpandedCats(prev => 
      prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
    );
  };

  const toggleSub = (label: string) => {
    setExpandedSubs(prev => 
      prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
    );
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 transition-opacity backdrop-blur-sm"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-[var(--ft-bg)] border-r border-[var(--ft-border)] transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="h-28 flex flex-col justify-center px-6 border-b border-[var(--ft-border)] relative shrink-0 bg-gradient-to-b from-[var(--ft-card)] to-transparent">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 text-[var(--ft-text-muted)] hover:text-[var(--ft-text)] transition-colors"
          >
            <X size={20} />
          </button>
          <h1 className="font-black text-2xl tracking-[0.2em] text-[var(--ft-gold)] uppercase">Forja</h1>
          <p className="text-[10px] text-[var(--ft-text-muted)] font-bold tracking-widest uppercase mt-1">Sua vida em ordem</p>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-2 custom-scrollbar no-scrollbar">
          {/* Dashboard Item */}
          <button
            onClick={() => {
              onSelectModule('painel');
              onClose();
            }}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200 ${activeModule === 'painel'
              ? 'bg-[var(--ft-gold)] text-[var(--ft-bg)] font-black'
              : 'text-[var(--ft-text-muted)] hover:bg-[var(--ft-card)] hover:text-[var(--ft-text)]'
              }`}
          >
            <LayoutDashboard size={20} />
            <span className="text-sm uppercase tracking-widest">Painel</span>
          </button>

          <div className="h-px bg-[var(--ft-border)] mx-4 my-2 opacity-50" />

          {menuStructure.map((cat) => {
            const isExpanded = expandedCats.includes(cat.label);
            const CatIcon = cat.icon;

            return (
              <div key={cat.label} className="space-y-1">
                <button
                  onClick={() => toggleCat(cat.label)}
                  className="w-full flex items-center justify-between px-4 py-2 text-[10px] font-black text-[var(--ft-gold)] uppercase tracking-[0.3em] hover:bg-[var(--ft-gold)]/5 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <CatIcon size={12} strokeWidth={3} />
                    {cat.label}
                  </div>
                  {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>

                {isExpanded && (
                  <div className="space-y-1 ml-2 pl-2 border-l border-[var(--ft-border)]/50">
                    {cat.subcategories.map((sub) => {
                      const hasItems = sub.items && sub.items.length > 0;
                      const isSubExpanded = expandedSubs.includes(sub.label);
                      const SubIcon = sub.icon;
                      const isActive = activeModule === sub.id;

                      if (!hasItems) {
                        return (
                          <button
                            key={sub.label}
                            onClick={() => {
                              if (sub.id) {
                                onSelectModule(sub.id);
                                onClose();
                              }
                            }}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${isActive
                              ? 'bg-[var(--ft-gold)] text-[var(--ft-bg)] font-black shadow-lg shadow-[var(--ft-gold)]/20'
                              : 'text-[var(--ft-text-muted)] hover:bg-[var(--ft-card)]'
                              }`}
                          >
                            <SubIcon size={18} />
                            <span className="text-sm font-bold tracking-tight">{sub.label}</span>
                          </button>
                        );
                      }

                      return (
                        <div key={sub.label} className="space-y-1">
                          <button
                            onClick={() => toggleSub(sub.label)}
                            className="w-full flex items-center justify-between px-3 py-2.5 text-[var(--ft-text-muted)] hover:bg-[var(--ft-card)] rounded-xl transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <SubIcon size={18} />
                              <span className="text-sm font-bold tracking-tight">{sub.label}</span>
                            </div>
                            {isSubExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                          </button>

                          {isSubExpanded && (
                            <div className="space-y-1 ml-4 pl-3 border-l-2 border-[var(--ft-gold)]/20">
                              {sub.items?.map((item) => {
                                const isItemActive = activeModule === item.id;
                                const ItemIcon = item.icon;
                                return (
                                  <button
                                    key={item.id}
                                    onClick={() => {
                                      onSelectModule(item.id);
                                      onClose();
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-all ${isItemActive
                                      ? 'text-[var(--ft-gold)] font-black scale-105'
                                      : 'text-[var(--ft-text-muted)]/60 hover:text-[var(--ft-text)]'
                                      }`}
                                  >
                                    <ItemIcon size={14} />
                                    <span className="text-xs font-bold uppercase tracking-wider">{item.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
