import React, { useState } from 'react';
import { Dumbbell, CheckCircle2, Circle, Plus, Trash2, Edit2, Activity, Flame, Timer, Route } from 'lucide-react';

interface Exercise {
  id: number;
  name: string;
  sets: string;
  reps: string;
  weight: string;
  done: boolean;
}

interface CardioData {
  duration: string;
  distance: string;
  calories: string;
  type: string;
}

export function WorkoutScreen() {
  const [activeTab, setActiveTab] = useState<'treino' | 'cardio'>('treino');
  
  // Workout State
  const [exercises, setExercises] = useState<Exercise[]>([
    { id: 1, name: 'Supino Reto', sets: '4', reps: '8-10', weight: '80kg', done: true },
    { id: 2, name: 'Supino Inclinado Halteres', sets: '3', reps: '10-12', weight: '30kg', done: true },
    { id: 3, name: 'Crucifixo Máquina', sets: '3', reps: '12-15', weight: '65kg', done: false },
    { id: 4, name: 'Tríceps Corda', sets: '4', reps: '12', weight: '45kg', done: false },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newExName, setNewExName] = useState('');
  const [newExSets, setNewExSets] = useState('');
  const [newExReps, setNewExReps] = useState('');
  const [newExWeight, setNewExWeight] = useState('');
  
  const [frequency, setFrequency] = useState<number[]>([0, 1, 2]); // Indices of active days

  // Cardio State
  const [cardioData, setCardioData] = useState<CardioData>({
    duration: '30',
    distance: '5.2',
    calories: '320',
    type: 'Corrida',
  });
  const [isEditingCardio, setIsEditingCardio] = useState(false);
  const [tempCardio, setTempCardio] = useState<CardioData>(cardioData);

  const toggleExercise = (id: number) => {
    setExercises(exercises.map(ex => 
      ex.id === id ? { ...ex, done: !ex.done } : ex
    ));
  };

  const deleteExercise = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setExercises(exercises.filter(ex => ex.id !== id));
  };

  const startEditExercise = (ex: Exercise, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(ex.id);
    setNewExName(ex.name);
    setNewExSets(ex.sets);
    setNewExReps(ex.reps);
    setNewExWeight(ex.weight);
    setIsAdding(true);
  };

  const handleSaveExercise = () => {
    if (newExName.trim()) {
      if (editingId !== null) {
        setExercises(exercises.map(ex => 
          ex.id === editingId ? {
            ...ex,
            name: newExName,
            sets: newExSets || '-',
            reps: newExReps || '-',
            weight: newExWeight || '-',
          } : ex
        ));
      } else {
        const newEx: Exercise = {
          id: Date.now(),
          name: newExName,
          sets: newExSets || '-',
          reps: newExReps || '-',
          weight: newExWeight || '-',
          done: false,
        };
        setExercises([...exercises, newEx]);
      }
      resetForm();
    }
  };

  const resetForm = () => {
    setNewExName('');
    setNewExSets('');
    setNewExReps('');
    setNewExWeight('');
    setIsAdding(false);
    setEditingId(null);
  };

  const toggleFrequencyDay = (index: number) => {
    if (frequency.includes(index)) {
      setFrequency(frequency.filter(i => i !== index));
    } else {
      setFrequency([...frequency, index]);
    }
  };

  const handleSaveCardio = () => {
    setCardioData(tempCardio);
    setIsEditingCardio(false);
  };

  return (
    <div className="p-5 space-y-6 pb-24 h-full flex flex-col relative overflow-y-auto">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide">Lar.</h2>
        <p className="text-[var(--color-forja-text-muted)] text-sm">Forja física.</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-[var(--color-forja-surface)] p-1 rounded-xl border border-[var(--color-forja-border)]">
        <button
          onClick={() => setActiveTab('treino')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${
            activeTab === 'treino' 
              ? 'bg-[var(--color-forja-card)] text-[var(--color-forja-gold)] shadow-sm' 
              : 'text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)]'
          }`}
        >
          Musculação
        </button>
        <button
          onClick={() => setActiveTab('cardio')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${
            activeTab === 'cardio' 
              ? 'bg-[var(--color-forja-card)] text-[var(--color-forja-gold)] shadow-sm' 
              : 'text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)]'
          }`}
        >
          Cardio
        </button>
      </div>

      {activeTab === 'treino' ? (
        <>
          {/* Treino do Dia */}
          <div className="bg-gradient-to-br from-[var(--color-forja-card)] to-[var(--color-forja-surface)] p-5 rounded-2xl border border-[var(--color-forja-border)] relative overflow-hidden">
            <Dumbbell size={120} className="absolute -right-4 -bottom-4 text-[var(--color-forja-surface)] opacity-50" />
            <div className="relative z-10">
              <span className="text-xs text-[var(--color-forja-gold)] uppercase tracking-widest font-bold mb-1 block">Treino do Dia</span>
              <h3 className="text-2xl font-bold text-[var(--color-forja-text)] mb-2">Peito & Tríceps</h3>
              <p className="text-sm text-[var(--color-forja-text-muted)]">Duração estimada: 60 min</p>
            </div>
          </div>

          {/* Frequência */}
          <div className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-border)]">
            <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-3">Frequência Semanal</h3>
            <div className="flex justify-between">
              {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((day, i) => (
                <button 
                  key={i} 
                  onClick={() => toggleFrequencyDay(i)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    frequency.includes(i) 
                      ? 'bg-[var(--color-forja-gold)] text-[var(--color-forja-bg)]' 
                      : 'bg-[var(--color-forja-surface)] text-[var(--color-forja-text-muted)] hover:border hover:border-[var(--color-forja-gold)]/50'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Add/Edit Exercise Form */}
          {isAdding && (
            <div className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-gold)]/50 space-y-3">
              <input
                type="text"
                value={newExName}
                onChange={(e) => setNewExName(e.target.value)}
                placeholder="Nome do exercício..."
                className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                autoFocus
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={newExSets}
                  onChange={(e) => setNewExSets(e.target.value)}
                  placeholder="Séries"
                  className="bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                />
                <input
                  type="text"
                  value={newExReps}
                  onChange={(e) => setNewExReps(e.target.value)}
                  placeholder="Reps"
                  className="bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                />
                <input
                  type="text"
                  value={newExWeight}
                  onChange={(e) => setNewExWeight(e.target.value)}
                  placeholder="Carga"
                  className="bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button 
                  onClick={resetForm}
                  className="px-4 py-2 text-sm text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)]"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveExercise}
                  className="px-4 py-2 text-sm bg-[var(--color-forja-gold)] text-[var(--color-forja-bg)] rounded-xl font-bold"
                >
                  {editingId !== null ? 'Salvar' : 'Adicionar'}
                </button>
              </div>
            </div>
          )}

          {/* Exercícios */}
          <div className="space-y-3 flex-1">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Exercícios</h3>
              {!isAdding && (
                <button 
                  onClick={() => setIsAdding(true)}
                  className="text-[var(--color-forja-gold)] text-sm font-medium flex items-center gap-1 hover:text-[var(--color-forja-bronze)] transition-colors"
                >
                  <Plus size={16} /> Adicionar
                </button>
              )}
            </div>
            {exercises.map(ex => (
              <div 
                key={ex.id} 
                className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                  ex.done 
                    ? 'bg-[var(--color-forja-success)]/10 border-[var(--color-forja-success)]/30 opacity-80' 
                    : 'bg-[var(--color-forja-card)] border-[var(--color-forja-border)] hover:border-[var(--color-forja-gold)]/30'
                }`}
                onClick={() => toggleExercise(ex.id)}
              >
                <div className="flex items-center gap-3">
                  <button className="text-[var(--color-forja-gold)] focus:outline-none">
                    {ex.done ? (
                      <CheckCircle2 size={24} className="text-[var(--color-forja-success)]" />
                    ) : (
                      <Circle size={24} className="text-[var(--color-forja-text-muted)]" />
                    )}
                  </button>
                  <div>
                    <p className={`font-semibold ${ex.done ? 'text-[var(--color-forja-text-muted)] line-through' : 'text-[var(--color-forja-text)]'}`}>{ex.name}</p>
                    <p className="text-xs text-[var(--color-forja-text-muted)] mt-0.5">{ex.sets}x {ex.reps}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-[var(--color-forja-surface)] px-3 py-1.5 rounded-xl border border-[var(--color-forja-border)]">
                    <span className={`text-sm font-bold ${ex.done ? 'text-[var(--color-forja-text-muted)]' : 'text-[var(--color-forja-gold)]'}`}>{ex.weight}</span>
                  </div>
                  <button 
                    onClick={(e) => startEditExercise(ex, e)}
                    className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-gold)] p-1.5 transition-colors"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={(e) => deleteExercise(ex.id, e)}
                    className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-danger)] p-1.5 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
            {exercises.length === 0 && (
              <div className="text-center py-6 text-[var(--color-forja-text-muted)] text-sm">
                Nenhum exercício planejado.
              </div>
            )}
          </div>
        </>
      ) : (
        /* Cardio Section */
        <div className="space-y-6">
          {/* Cardio Dashboard */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[var(--color-forja-card)] p-4 rounded-2xl border border-[var(--color-forja-border)] flex flex-col items-center justify-center text-center">
              <Timer className="text-[var(--color-forja-gold)] mb-2" size={28} />
              <span className="text-3xl font-bold text-[var(--color-forja-text)]">{cardioData.duration}</span>
              <span className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider mt-1">Minutos</span>
            </div>
            <div className="bg-[var(--color-forja-card)] p-4 rounded-2xl border border-[var(--color-forja-border)] flex flex-col items-center justify-center text-center">
              <Flame className="text-[var(--color-forja-danger)] mb-2" size={28} />
              <span className="text-3xl font-bold text-[var(--color-forja-text)]">{cardioData.calories}</span>
              <span className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider mt-1">Kcal</span>
            </div>
            <div className="bg-[var(--color-forja-card)] p-4 rounded-2xl border border-[var(--color-forja-border)] flex flex-col items-center justify-center text-center col-span-2">
              <div className="flex items-center gap-3 mb-2">
                <Route className="text-[var(--color-forja-success)]" size={24} />
                <span className="text-lg font-bold text-[var(--color-forja-text)]">{cardioData.type}</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-[var(--color-forja-text)]">{cardioData.distance}</span>
                <span className="text-sm text-[var(--color-forja-text-muted)] font-medium">km</span>
              </div>
            </div>
          </div>

          {/* Edit Cardio Form */}
          <div className="bg-[var(--color-forja-card)] p-5 rounded-2xl border border-[var(--color-forja-border)]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Registro de Cardio</h3>
              {!isEditingCardio ? (
                <button 
                  onClick={() => {
                    setTempCardio(cardioData);
                    setIsEditingCardio(true);
                  }}
                  className="text-[var(--color-forja-gold)] text-sm font-medium flex items-center gap-1 hover:text-[var(--color-forja-bronze)] transition-colors"
                >
                  <Edit2 size={16} /> Editar
                </button>
              ) : null}
            </div>

            {isEditingCardio ? (
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-1 block">Tipo de Atividade</label>
                  <input
                    type="text"
                    value={tempCardio.type}
                    onChange={(e) => setTempCardio({...tempCardio, type: e.target.value})}
                    className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-1 block">Duração (min)</label>
                    <input
                      type="number"
                      value={tempCardio.duration}
                      onChange={(e) => setTempCardio({...tempCardio, duration: e.target.value})}
                      className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-1 block">Distância (km)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={tempCardio.distance}
                      onChange={(e) => setTempCardio({...tempCardio, distance: e.target.value})}
                      className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-1 block">Calorias (kcal)</label>
                  <input
                    type="number"
                    value={tempCardio.calories}
                    onChange={(e) => setTempCardio({...tempCardio, calories: e.target.value})}
                    className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button 
                    onClick={() => setIsEditingCardio(false)}
                    className="px-4 py-2 text-sm text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)]"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={handleSaveCardio}
                    className="px-4 py-2 text-sm bg-[var(--color-forja-gold)] text-[var(--color-forja-bg)] rounded-xl font-bold"
                  >
                    Salvar
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center p-6 border-2 border-dashed border-[var(--color-forja-border)] rounded-xl bg-[var(--color-forja-surface)]/50">
                <Activity className="text-[var(--color-forja-text-muted)] mr-2" size={20} />
                <span className="text-[var(--color-forja-text-muted)] text-sm">Clique em editar para atualizar seus dados de cardio de hoje.</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
