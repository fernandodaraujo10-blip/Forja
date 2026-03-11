import React, { useState } from 'react';
import { Plus, Droplets, Utensils, CheckCircle2, Circle, Trash2, Edit2, Scale } from 'lucide-react';
import { WeightTrackerModal } from '../components/WeightTrackerModal';

interface Meal {
  id: number;
  name: string;
  time: string;
  calories: number;
  protein: number;
  done: boolean;
}

export function NutritionScreen() {
  const [meals, setMeals] = useState<Meal[]>([
    { id: 1, name: 'Café da Manhã', time: '07:30', calories: 450, protein: 30, done: true },
    { id: 2, name: 'Almoço', time: '12:30', calories: 800, protein: 50, done: true },
    { id: 3, name: 'Lanche', time: '16:00', calories: 300, protein: 25, done: false },
    { id: 4, name: 'Jantar', time: '20:00', calories: 600, protein: 40, done: false },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [editingMealId, setEditingMealId] = useState<number | null>(null);
  const [newMealName, setNewMealName] = useState('');
  const [newMealTime, setNewMealTime] = useState('');
  const [newMealCalories, setNewMealCalories] = useState('');
  const [newMealProtein, setNewMealProtein] = useState('');
  const [isWeightTrackerOpen, setIsWeightTrackerOpen] = useState(false);

  const toggleMeal = (id: number) => {
    setMeals(meals.map(meal => 
      meal.id === id ? { ...meal, done: !meal.done } : meal
    ));
  };

  const deleteMeal = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setMeals(meals.filter(meal => meal.id !== id));
  };

  const handleEditMeal = (meal: Meal, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingMealId(meal.id);
    setNewMealName(meal.name);
    setNewMealTime(meal.time);
    setNewMealCalories(meal.calories.toString());
    setNewMealProtein(meal.protein.toString());
    setIsAdding(true);
  };

  const handleAddMeal = () => {
    if (newMealName.trim() && newMealTime.trim()) {
      if (editingMealId !== null) {
        setMeals(meals.map(meal => 
          meal.id === editingMealId 
            ? {
                ...meal,
                name: newMealName,
                time: newMealTime,
                calories: parseInt(newMealCalories) || 0,
                protein: parseInt(newMealProtein) || 0,
              }
            : meal
        ).sort((a, b) => a.time.localeCompare(b.time)));
      } else {
        const newMeal: Meal = {
          id: Date.now(),
          name: newMealName,
          time: newMealTime,
          calories: parseInt(newMealCalories) || 0,
          protein: parseInt(newMealProtein) || 0,
          done: false,
        };
        setMeals([...meals, newMeal].sort((a, b) => a.time.localeCompare(b.time)));
      }
      
      setNewMealName('');
      setNewMealTime('');
      setNewMealCalories('');
      setNewMealProtein('');
      setIsAdding(false);
      setEditingMealId(null);
    }
  };

  const handleCancelAdd = () => {
    setIsAdding(false);
    setEditingMealId(null);
    setNewMealName('');
    setNewMealTime('');
    setNewMealCalories('');
    setNewMealProtein('');
  };

  const currentCalories = meals.filter(m => m.done).reduce((acc, curr) => acc + curr.calories, 0);
  const currentProtein = meals.filter(m => m.done).reduce((acc, curr) => acc + curr.protein, 0);

  const macros = [
    { label: 'Calorias', current: currentCalories, target: 2400, unit: 'kcal', color: 'text-[var(--color-forja-gold)]' },
    { label: 'Proteína', current: currentProtein, target: 180, unit: 'g', color: 'text-[var(--color-forja-text-muted)]' },
    { label: 'Carbo', current: 180, target: 250, unit: 'g', color: 'text-[var(--color-forja-success)]' },
    { label: 'Gordura', current: 55, target: 75, unit: 'g', color: 'text-[var(--color-forja-warning)]' },
  ];

  return (
    <div className="p-5 space-y-6 pb-24 h-full flex flex-col relative">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide">Nutrição.</h2>
          <p className="text-[var(--color-forja-text-muted)] text-sm">Combustível para a máquina.</p>
        </div>
        <button 
          onClick={() => setIsWeightTrackerOpen(true)}
          className="flex items-center gap-2 px-3 py-2 bg-[var(--color-forja-surface)] rounded-xl text-[var(--color-forja-gold)] hover:bg-[var(--color-forja-gold)]/10 transition-colors text-sm font-bold"
        >
          <Scale size={18} />
          <span>Peso</span>
        </button>
      </div>

      {/* Macros */}
      <div className="grid grid-cols-2 gap-3">
        {macros.map(macro => (
          <div key={macro.label} className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-border)]">
            <p className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-2">{macro.label}</p>
            <div className="flex items-end gap-1 mb-2">
              <span className={`text-2xl font-bold ${macro.color}`}>{macro.current}</span>
              <span className="text-xs text-[var(--color-forja-text-muted)] mb-1">/ {macro.target}{macro.unit}</span>
            </div>
            <div className="h-1.5 w-full bg-[var(--color-forja-surface)] rounded-full overflow-hidden">
              <div className={`h-full bg-current ${macro.color} rounded-full transition-all duration-500`} style={{ width: `${Math.min((macro.current / macro.target) * 100, 100)}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Água */}
      <div className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-border)] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[var(--color-forja-info)]/10 flex items-center justify-center text-[var(--color-forja-text-muted)]">
            <Droplets size={24} />
          </div>
          <div>
            <p className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider">Água do Dia</p>
            <p className="text-xl font-bold text-[var(--color-forja-text)]">1.5L <span className="text-sm text-[var(--color-forja-text-muted)] font-normal">/ 3.0L</span></p>
          </div>
        </div>
        <button className="w-10 h-10 bg-[var(--color-forja-surface)] rounded-full flex items-center justify-center text-[var(--color-forja-text-muted)] hover:bg-[var(--color-forja-info)]/20 transition-colors">
          <Plus size={20} />
        </button>
      </div>

      {/* Add Meal Form */}
      {isAdding && (
        <div className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-gold)]/50 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <input
              type="text"
              value={newMealName}
              onChange={(e) => setNewMealName(e.target.value)}
              placeholder="Nome..."
              className="col-span-2 bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
              autoFocus
            />
            <input
              type="time"
              value={newMealTime}
              onChange={(e) => setNewMealTime(e.target.value)}
              className="bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              value={newMealCalories}
              onChange={(e) => setNewMealCalories(e.target.value)}
              placeholder="Calorias (kcal)"
              className="bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
            />
            <input
              type="number"
              value={newMealProtein}
              onChange={(e) => setNewMealProtein(e.target.value)}
              placeholder="Proteína (g)"
              className="bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button 
              onClick={handleCancelAdd}
              className="px-4 py-2 text-sm text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)]"
            >
              Cancelar
            </button>
            <button 
              onClick={handleAddMeal}
              className="px-4 py-2 text-sm bg-[var(--color-forja-gold)] text-[var(--color-forja-bg)] rounded-xl font-bold"
            >
              {editingMealId !== null ? 'Salvar' : 'Adicionar'}
            </button>
          </div>
        </div>
      )}

      {/* Refeições */}
      <div className="space-y-3 flex-1">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Refeições</h3>
          {!isAdding && (
            <button 
              onClick={() => setIsAdding(true)}
              className="text-[var(--color-forja-gold)] text-sm font-medium flex items-center gap-1 hover:text-[var(--color-forja-bronze)] transition-colors"
            >
              <Plus size={16} /> Adicionar
            </button>
          )}
        </div>
        {meals.map(meal => (
          <div 
            key={meal.id} 
            className={`p-4 rounded-xl border flex justify-between items-center cursor-pointer transition-colors ${
              meal.done 
                ? 'bg-[var(--color-forja-success)]/10 border-[var(--color-forja-success)]/30 opacity-80' 
                : 'bg-[var(--color-forja-card)] border-[var(--color-forja-border)] hover:border-[var(--color-forja-gold)]/30'
            }`}
            onClick={() => toggleMeal(meal.id)}
          >
            <div className="flex items-center gap-3">
              <button className="text-[var(--color-forja-gold)] focus:outline-none">
                {meal.done ? (
                  <CheckCircle2 size={24} className="text-[var(--color-forja-success)]" />
                ) : (
                  <Circle size={24} className="text-[var(--color-forja-text-muted)]" />
                )}
              </button>
              <div>
                <p className={`font-semibold ${meal.done ? 'text-[var(--color-forja-text-muted)] line-through' : 'text-[var(--color-forja-text)]'}`}>{meal.name}</p>
                <p className="text-xs text-[var(--color-forja-gold)] font-mono">{meal.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className={`text-sm font-bold ${meal.done ? 'text-[var(--color-forja-text-muted)]' : 'text-[var(--color-forja-text)]'}`}>{meal.calories} kcal</p>
                <p className="text-xs text-[var(--color-forja-text-muted)]">{meal.protein}g prot</p>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={(e) => handleEditMeal(meal, e)}
                  className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-gold)] p-1 transition-colors"
                >
                  <Edit2 size={16} />
                </button>
                <button 
                  onClick={(e) => deleteMeal(meal.id, e)}
                  className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-danger)] p-1 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {meals.length === 0 && (
          <div className="text-center py-6 text-[var(--color-forja-text-muted)] text-sm">
            Nenhuma refeição planejada.
          </div>
        )}
      </div>

      {isWeightTrackerOpen && (
        <WeightTrackerModal onClose={() => setIsWeightTrackerOpen(false)} />
      )}
    </div>
  );
}
