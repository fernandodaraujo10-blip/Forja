import React, { useState, useEffect } from 'react';
import { X, TrendingUp, TrendingDown, Minus, Activity, Scale } from 'lucide-react';

interface WeightEntry {
  date: string; // YYYY-MM-DD
  weight: number;
}

interface WeightTrackerModalProps {
  onClose: () => void;
}

export function WeightTrackerModal({ onClose }: WeightTrackerModalProps) {
  // Calculadora State
  const [currentWeight, setCurrentWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<'M' | 'F'>('M');
  const [activityLevel, setActivityLevel] = useState<number>(1.2); // 1.2 Sedentary, 1.375 Light, 1.55 Moderate, 1.725 Active, 1.9 Very Active

  // Histórico State
  const [entries, setEntries] = useState<WeightEntry[]>([]);
  const [targetWeight, setTargetWeight] = useState<string>('');

  // Generate 3 months of dates (current month - 1, current month, current month + 1)
  const [dates, setDates] = useState<string[]>([]);

  useEffect(() => {
    const today = new Date();
    const newDates: string[] = [];
    
    // Start from 1 month ago
    const startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    // End 1 month in the future (end of that month)
    const endDate = new Date(today.getFullYear(), today.getMonth() + 2, 0);

    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      newDates.push(`${yyyy}-${mm}-${dd}`);
    }
    setDates(newDates);

    // Initialize with some mock data or empty
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;
    setEntries([{ date: todayStr, weight: 75 }]);
    setCurrentWeight('75');
  }, []);

  const handleWeightChange = (date: string, weightStr: string) => {
    const weight = parseFloat(weightStr);
    if (isNaN(weight)) {
      setEntries(entries.filter(e => e.date !== date));
      return;
    }

    const existing = entries.find(e => e.date === date);
    if (existing) {
      setEntries(entries.map(e => e.date === date ? { ...e, weight } : e));
    } else {
      setEntries([...entries, { date, weight }]);
    }
    
    // Update current weight if it's today
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;
    if (date === todayStr) {
      setCurrentWeight(weightStr);
    }
  };

  const getWeightForDate = (date: string) => {
    return entries.find(e => e.date === date)?.weight || '';
  };

  const getTrendIcon = (date: string, weight: number) => {
    // Find previous entry
    const sortedEntries = [...entries].sort((a, b) => a.date.localeCompare(b.date));
    const currentIndex = sortedEntries.findIndex(e => e.date === date);
    
    if (currentIndex > 0) {
      const prevWeight = sortedEntries[currentIndex - 1].weight;
      if (weight > prevWeight) return <TrendingUp size={16} className="text-[var(--color-forja-danger)]" />;
      if (weight < prevWeight) return <TrendingDown size={16} className="text-[var(--color-forja-success)]" />;
    }
    
    // Compare with target if no prev
    const target = parseFloat(targetWeight);
    if (!isNaN(target)) {
       if (weight > target) return <TrendingDown size={16} className="text-[var(--color-forja-success)]" />;
       if (weight < target) return <TrendingUp size={16} className="text-[var(--color-forja-danger)]" />;
    }

    return <Minus size={16} className="text-[var(--color-forja-text-muted)]" />;
  };

  // Calculations
  const w = parseFloat(currentWeight) || 0;
  const h = parseFloat(height) || 0; // cm
  const a = parseInt(age) || 0;

  const imc = (w > 0 && h > 0) ? (w / Math.pow(h / 100, 2)).toFixed(1) : '--';
  
  let tmb = 0;
  if (w > 0 && h > 0 && a > 0) {
    if (gender === 'M') {
      tmb = 88.362 + (13.397 * w) + (4.799 * h) - (5.677 * a);
    } else {
      tmb = 447.593 + (9.247 * w) + (3.098 * h) - (4.330 * a);
    }
  }
  const tdee = tmb > 0 ? (tmb * activityLevel).toFixed(0) : '--';

  return (
    <div className="fixed inset-0 z-50 bg-[var(--color-forja-bg)] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[var(--color-forja-border)] bg-[var(--color-forja-card)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--color-forja-surface)] flex items-center justify-center text-[var(--color-forja-gold)]">
            <Scale size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[var(--color-forja-text)]">Rastreador de Peso</h2>
            <p className="text-xs text-[var(--color-forja-text-muted)]">Acompanhe sua evolução</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-[var(--color-forja-surface)] flex items-center justify-center text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)] transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* Calculadora Section */}
        <div className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-border)] space-y-4">
          <h3 className="text-sm font-semibold text-[var(--color-forja-gold)] uppercase tracking-wider flex items-center gap-2">
            <Activity size={16} /> Calculadora (IMC & Calorias)
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-[var(--color-forja-text-muted)] mb-1 block">Peso Atual (kg)</label>
              <input 
                type="number" 
                value={currentWeight}
                onChange={(e) => setCurrentWeight(e.target.value)}
                className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                placeholder="Ex: 75.5"
              />
            </div>
            <div>
              <label className="text-xs text-[var(--color-forja-text-muted)] mb-1 block">Altura (cm)</label>
              <input 
                type="number" 
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                placeholder="Ex: 175"
              />
            </div>
            <div>
              <label className="text-xs text-[var(--color-forja-text-muted)] mb-1 block">Idade</label>
              <input 
                type="number" 
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                placeholder="Ex: 30"
              />
            </div>
            <div>
              <label className="text-xs text-[var(--color-forja-text-muted)] mb-1 block">Gênero</label>
              <select 
                value={gender}
                onChange={(e) => setGender(e.target.value as 'M' | 'F')}
                className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)] appearance-none"
              >
                <option value="M">Masculino</option>
                <option value="F">Feminino</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="text-xs text-[var(--color-forja-text-muted)] mb-1 block">Nível de Atividade</label>
              <select 
                value={activityLevel}
                onChange={(e) => setActivityLevel(parseFloat(e.target.value))}
                className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)] appearance-none"
              >
                <option value={1.2}>Sedentário (pouco ou nenhum exercício)</option>
                <option value={1.375}>Leve (exercício 1-3 dias/semana)</option>
                <option value={1.55}>Moderado (exercício 3-5 dias/semana)</option>
                <option value={1.725}>Ativo (exercício 6-7 dias/semana)</option>
                <option value={1.9}>Muito Ativo (exercício intenso diário)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-[var(--color-forja-surface)] p-3 rounded-xl border border-[var(--color-forja-border)] text-center">
              <p className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-1">IMC</p>
              <p className="text-2xl font-bold text-[var(--color-forja-gold)]">{imc}</p>
            </div>
            <div className="bg-[var(--color-forja-surface)] p-3 rounded-xl border border-[var(--color-forja-border)] text-center">
              <p className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-1">Gasto Diário</p>
              <p className="text-2xl font-bold text-[var(--color-forja-gold)]">{tdee} <span className="text-sm font-normal text-[var(--color-forja-text-muted)]">kcal</span></p>
            </div>
          </div>
        </div>

        {/* Histórico Section */}
        <div className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-border)] space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-semibold text-[var(--color-forja-gold)] uppercase tracking-wider">
              Histórico Diário
            </h3>
            <div className="flex items-center gap-2">
              <label className="text-xs text-[var(--color-forja-text-muted)]">Meta:</label>
              <input 
                type="number" 
                value={targetWeight}
                onChange={(e) => setTargetWeight(e.target.value)}
                className="w-16 bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-lg p-1 text-center text-sm text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                placeholder="kg"
              />
            </div>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
            {dates.map(date => {
              // Parse the date string as local time to avoid timezone shifts
              const [y, m, d_str] = date.split('-');
              const d = new Date(parseInt(y), parseInt(m) - 1, parseInt(d_str));
              
              const today = new Date();
              const yyyy = today.getFullYear();
              const mm = String(today.getMonth() + 1).padStart(2, '0');
              const dd = String(today.getDate()).padStart(2, '0');
              const todayStr = `${yyyy}-${mm}-${dd}`;
              
              const isToday = date === todayStr;
              const weight = getWeightForDate(date);
              const hasWeight = weight !== '';
              
              return (
                <div 
                  key={date} 
                  className={`flex items-center justify-between p-3 rounded-xl border ${
                    isToday ? 'border-[var(--color-forja-gold)] bg-[var(--color-forja-gold)]/5' : 'border-[var(--color-forja-border)] bg-[var(--color-forja-surface)]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 text-center">
                      <p className="text-xs text-[var(--color-forja-text-muted)] uppercase">
                        {d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}
                      </p>
                      <p className={`text-lg font-bold ${isToday ? 'text-[var(--color-forja-gold)]' : 'text-[var(--color-forja-text)]'}`}>
                        {d.getDate().toString().padStart(2, '0')}
                      </p>
                    </div>
                    <div className="w-px h-8 bg-[var(--color-forja-border)]"></div>
                    <p className="text-sm text-[var(--color-forja-text-muted)]">
                      {d.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {hasWeight && getTrendIcon(date, parseFloat(weight as string))}
                    <div className="relative">
                      <input 
                        type="number" 
                        value={weight}
                        onChange={(e) => handleWeightChange(date, e.target.value)}
                        className="w-20 bg-[var(--color-forja-bg)] border border-[var(--color-forja-border)] rounded-lg p-2 text-right text-[var(--color-forja-text)] font-bold focus:outline-none focus:border-[var(--color-forja-gold)]"
                        placeholder="--"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[var(--color-forja-text-muted)] pointer-events-none opacity-50">
                        kg
                      </span>
                    </div>
                  </div>
                </div>
              );
            }).reverse()}
          </div>
        </div>

      </div>
    </div>
  );
}
