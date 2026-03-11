import React, { useState } from 'react';
import { ChevronRight, TrendingUp, Award } from 'lucide-react';

type Timeframe = 'semana' | 'mes' | 'ano';

export function EvolutionScreen() {
  const [timeframe, setTimeframe] = useState<Timeframe>('semana');
  const [showDetails, setShowDetails] = useState(false);

  const getAreasData = (tf: Timeframe) => {
    switch (tf) {
      case 'semana':
        return [
          { name: 'Disciplina', value: 85, color: 'bg-[var(--color-forja-gold)]' },
          { name: 'Finanças', value: 60, color: 'bg-[var(--color-forja-bronze)]' },
          { name: 'Corpo', value: 90, color: 'bg-[var(--color-forja-success)]' },
          { name: 'Saúde', value: 75, color: 'bg-[var(--color-forja-info)]' },
          { name: 'Foco', value: 50, color: 'bg-[var(--color-forja-bronze)]' },
          { name: 'Autocontrole', value: 80, color: 'bg-[var(--color-forja-danger)]' },
        ];
      case 'mes':
        return [
          { name: 'Disciplina', value: 78, color: 'bg-[var(--color-forja-gold)]' },
          { name: 'Finanças', value: 65, color: 'bg-[var(--color-forja-bronze)]' },
          { name: 'Corpo', value: 85, color: 'bg-[var(--color-forja-success)]' },
          { name: 'Saúde', value: 70, color: 'bg-[var(--color-forja-info)]' },
          { name: 'Foco', value: 60, color: 'bg-[var(--color-forja-bronze)]' },
          { name: 'Autocontrole', value: 75, color: 'bg-[var(--color-forja-danger)]' },
        ];
      case 'ano':
        return [
          { name: 'Disciplina', value: 70, color: 'bg-[var(--color-forja-gold)]' },
          { name: 'Finanças', value: 55, color: 'bg-[var(--color-forja-bronze)]' },
          { name: 'Corpo', value: 80, color: 'bg-[var(--color-forja-success)]' },
          { name: 'Saúde', value: 85, color: 'bg-[var(--color-forja-info)]' },
          { name: 'Foco', value: 65, color: 'bg-[var(--color-forja-bronze)]' },
          { name: 'Autocontrole', value: 70, color: 'bg-[var(--color-forja-danger)]' },
        ];
    }
  };

  const areas = getAreasData(timeframe);
  const overallScore = Math.round(areas.reduce((acc, curr) => acc + curr.value, 0) / areas.length);

  return (
    <div className="p-5 space-y-8 pb-24">
      <div className="text-center space-y-2 mt-4">
        <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide uppercase">Evolução</h2>
        <p className="text-[var(--color-forja-text-muted)] text-sm">Seu padrão está sendo construído.</p>
      </div>

      {/* Timeframe Selector */}
      <div className="flex justify-center">
        <div className="bg-[var(--color-forja-card)] rounded-xl p-1 flex gap-1 border border-[var(--color-forja-border)]">
          {(['semana', 'mes', 'ano'] as Timeframe[]).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                timeframe === tf 
                  ? 'bg-[var(--color-forja-surface)] text-[var(--color-forja-gold)]' 
                  : 'text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)]'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Big Circle */}
      <div className="flex justify-center">
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-[var(--color-forja-card)]"
              strokeWidth="2"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-[var(--color-forja-gold)] transition-all duration-500 ease-out"
              strokeDasharray={`${overallScore}, 100`}
              strokeWidth="2"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-bold text-[var(--color-forja-text)]">{overallScore}%</span>
            <span className="text-xs text-[var(--color-forja-gold)] uppercase tracking-widest mt-1">Geral</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="bg-[var(--color-forja-card)] border border-[var(--color-forja-border)] rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-[var(--color-forja-gold)]/30 transition-colors"
        >
          <TrendingUp size={24} className="text-[var(--color-forja-gold)]" />
          <span className="text-xs font-semibold text-[var(--color-forja-text)] uppercase tracking-wider">
            {showDetails ? 'Ocultar Detalhes' : 'Ver Detalhes'}
          </span>
        </button>
        <button className="bg-[var(--color-forja-card)] border border-[var(--color-forja-border)] rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-[var(--color-forja-gold)]/30 transition-colors">
          <Award size={24} className="text-[var(--color-forja-gold)]" />
          <span className="text-xs font-semibold text-[var(--color-forja-text)] uppercase tracking-wider">Conquistas</span>
        </button>
      </div>

      {/* Bars */}
      <div className="space-y-4 bg-[var(--color-forja-card)] p-5 rounded-2xl border border-[var(--color-forja-border)]">
        <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-4">Métricas por Área</h3>
        {areas.map((area) => (
          <div key={area.name} className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-[var(--color-forja-text)] font-medium uppercase tracking-wide">{area.name}</span>
              <span className="text-[var(--color-forja-text-muted)]">{area.value}%</span>
            </div>
            <div className="h-1.5 w-full bg-[var(--color-forja-surface)] rounded-full overflow-hidden">
              <div className={`h-full ${area.color} rounded-full transition-all duration-500 ease-out`} style={{ width: `${area.value}%` }} />
            </div>
            {showDetails && (
              <div className="pt-1 text-[10px] text-[var(--color-forja-text-muted)] animate-in fade-in slide-in-from-top-1">
                Tendência: {area.value > 70 ? '+ Positiva' : '- Requer atenção'}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
