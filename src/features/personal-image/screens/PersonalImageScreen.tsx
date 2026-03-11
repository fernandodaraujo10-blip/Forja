import React, { useState } from 'react';
import { CheckCircle2, Circle, Scissors, Droplet, Plus, Trash2, Edit2, Wrench, Activity, CheckSquare } from 'lucide-react';

interface ChecklistItem {
  id: number;
  name: string;
  done: boolean;
}

interface MaintenanceItem {
  id: number;
  name: string;
  daysLeft: number;
}

export function PersonalImageScreen() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    { id: 1, name: 'Skincare Matinal', done: true },
    { id: 2, name: 'Cabelo Alinhado', done: true },
    { id: 3, name: 'Perfume', done: true },
    { id: 4, name: 'Skincare Noturno', done: false },
  ]);

  const [maintenances, setMaintenances] = useState<MaintenanceItem[]>([
    { id: 1, name: 'Corte de Cabelo', daysLeft: 5 },
    { id: 2, name: 'Reposição Skincare', daysLeft: 15 },
  ]);

  // Checklist State
  const [isAddingChecklist, setIsAddingChecklist] = useState(false);
  const [editingChecklistId, setEditingChecklistId] = useState<number | null>(null);
  const [newChecklistName, setNewChecklistName] = useState('');

  // Maintenance State
  const [isAddingMaintenance, setIsAddingMaintenance] = useState(false);
  const [editingMaintenanceId, setEditingMaintenanceId] = useState<number | null>(null);
  const [newMaintenanceName, setNewMaintenanceName] = useState('');
  const [newMaintenanceDays, setNewMaintenanceDays] = useState<number | ''>('');

  // --- Checklist Functions ---
  const toggleChecklistItem = (id: number) => {
    setChecklist(checklist.map(item => 
      item.id === id ? { ...item, done: !item.done } : item
    ));
  };

  const deleteChecklistItem = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setChecklist(checklist.filter(item => item.id !== id));
  };

  const startEditChecklistItem = (item: ChecklistItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingChecklistId(item.id);
    setNewChecklistName(item.name);
    setIsAddingChecklist(true);
  };

  const handleSaveChecklistItem = () => {
    if (newChecklistName.trim()) {
      if (editingChecklistId !== null) {
        setChecklist(checklist.map(item => 
          item.id === editingChecklistId ? { ...item, name: newChecklistName } : item
        ));
      } else {
        const newItem: ChecklistItem = {
          id: Date.now(),
          name: newChecklistName,
          done: false,
        };
        setChecklist([...checklist, newItem]);
      }
      resetChecklistForm();
    }
  };

  const resetChecklistForm = () => {
    setNewChecklistName('');
    setIsAddingChecklist(false);
    setEditingChecklistId(null);
  };

  // --- Maintenance Functions ---
  const deleteMaintenanceItem = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setMaintenances(maintenances.filter(item => item.id !== id));
  };

  const startEditMaintenanceItem = (item: MaintenanceItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingMaintenanceId(item.id);
    setNewMaintenanceName(item.name);
    setNewMaintenanceDays(item.daysLeft);
    setIsAddingMaintenance(true);
  };

  const handleSaveMaintenanceItem = () => {
    if (newMaintenanceName.trim() && newMaintenanceDays !== '') {
      if (editingMaintenanceId !== null) {
        setMaintenances(maintenances.map(item => 
          item.id === editingMaintenanceId ? { ...item, name: newMaintenanceName, daysLeft: Number(newMaintenanceDays) } : item
        ));
      } else {
        const newItem: MaintenanceItem = {
          id: Date.now(),
          name: newMaintenanceName,
          daysLeft: Number(newMaintenanceDays),
        };
        setMaintenances([...maintenances, newItem]);
      }
      resetMaintenanceForm();
    }
  };

  const resetMaintenanceForm = () => {
    setNewMaintenanceName('');
    setNewMaintenanceDays('');
    setIsAddingMaintenance(false);
    setEditingMaintenanceId(null);
  };

  // Dashboard Stats
  const completedChecklist = checklist.filter(item => item.done).length;
  const totalChecklist = checklist.length;
  const checklistProgress = totalChecklist === 0 ? 0 : Math.round((completedChecklist / totalChecklist) * 100);
  const pendingMaintenances = maintenances.filter(m => m.daysLeft <= 7).length;

  return (
    <div className="p-5 space-y-6 pb-24 h-full flex flex-col relative overflow-y-auto">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide">Lar.</h2>
        <p className="text-[var(--color-forja-text-muted)] text-sm">Aparência.</p>
      </div>

      {/* Dashboard */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-border)] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--color-forja-surface)] flex items-center justify-center text-[var(--color-forja-gold)]">
              <CheckSquare size={16} />
            </div>
            <span className="text-xs font-bold text-[var(--color-forja-text-muted)]">{checklistProgress}%</span>
          </div>
          <div>
            <p className="text-2xl font-bold text-[var(--color-forja-text)]">{completedChecklist}/{totalChecklist}</p>
            <p className="text-xs text-[var(--color-forja-text-muted)] mt-1 uppercase tracking-wider">Checklist</p>
          </div>
        </div>

        <div className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-border)] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--color-forja-surface)] flex items-center justify-center text-[var(--color-forja-gold)]">
              <Wrench size={16} />
            </div>
            <span className="text-xs font-bold text-[var(--color-forja-danger)]">{pendingMaintenances > 0 ? 'Atenção' : 'OK'}</span>
          </div>
          <div>
            <p className="text-2xl font-bold text-[var(--color-forja-text)]">{maintenances.length}</p>
            <p className="text-xs text-[var(--color-forja-text-muted)] mt-1 uppercase tracking-wider">Manutenções</p>
          </div>
        </div>
      </div>

      {/* Checklist Section */}
      <div className="space-y-3">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Checklist Diário</h3>
          {!isAddingChecklist && (
            <button 
              onClick={() => setIsAddingChecklist(true)}
              className="text-[var(--color-forja-gold)] text-sm font-medium flex items-center gap-1 hover:text-[var(--color-forja-bronze)] transition-colors"
            >
              <Plus size={16} /> Adicionar
            </button>
          )}
        </div>

        {isAddingChecklist && (
          <div className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-gold)]/50 space-y-3">
            <input
              type="text"
              value={newChecklistName}
              onChange={(e) => setNewChecklistName(e.target.value)}
              placeholder="Novo cuidado..."
              className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button 
                onClick={resetChecklistForm}
                className="px-4 py-2 text-sm text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)]"
              >
                Cancelar
              </button>
              <button 
                onClick={handleSaveChecklistItem}
                className="px-4 py-2 text-sm bg-[var(--color-forja-gold)] text-[var(--color-forja-bg)] rounded-xl font-bold"
              >
                {editingChecklistId !== null ? 'Salvar' : 'Adicionar'}
              </button>
            </div>
          </div>
        )}

        {checklist.map(item => (
          <div 
            key={item.id} 
            className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
              item.done 
                ? 'bg-[var(--color-forja-success)]/10 border-[var(--color-forja-success)]/30 opacity-80' 
                : 'bg-[var(--color-forja-card)] border-[var(--color-forja-border)] hover:border-[var(--color-forja-gold)]/30'
            }`}
            onClick={() => toggleChecklistItem(item.id)}
          >
            <div className="flex items-center gap-3">
              <button className="text-[var(--color-forja-gold)] focus:outline-none">
                {item.done ? (
                  <CheckCircle2 size={24} className="text-[var(--color-forja-success)]" />
                ) : (
                  <Circle size={24} className="text-[var(--color-forja-text-muted)]" />
                )}
              </button>
              <span className={`font-semibold ${item.done ? 'text-[var(--color-forja-text-muted)] line-through' : 'text-[var(--color-forja-text)]'}`}>
                {item.name}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={(e) => startEditChecklistItem(item, e)}
                className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-gold)] p-1.5 transition-colors"
              >
                <Edit2 size={16} />
              </button>
              <button 
                onClick={(e) => deleteChecklistItem(item.id, e)}
                className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-danger)] p-1.5 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {checklist.length === 0 && !isAddingChecklist && (
          <div className="text-center py-6 text-[var(--color-forja-text-muted)] text-sm">
            Nenhum item no checklist.
          </div>
        )}
      </div>

      {/* Manutenções Section */}
      <div className="space-y-3">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Manutenções</h3>
          {!isAddingMaintenance && (
            <button 
              onClick={() => setIsAddingMaintenance(true)}
              className="text-[var(--color-forja-gold)] text-sm font-medium flex items-center gap-1 hover:text-[var(--color-forja-bronze)] transition-colors"
            >
              <Plus size={16} /> Adicionar
            </button>
          )}
        </div>

        {isAddingMaintenance && (
          <div className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-gold)]/50 space-y-3">
            <input
              type="text"
              value={newMaintenanceName}
              onChange={(e) => setNewMaintenanceName(e.target.value)}
              placeholder="Nome da manutenção..."
              className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
              autoFocus
            />
            <input
              type="number"
              value={newMaintenanceDays}
              onChange={(e) => setNewMaintenanceDays(e.target.value ? Number(e.target.value) : '')}
              placeholder="Dias restantes..."
              className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
            />
            <div className="flex justify-end gap-2">
              <button 
                onClick={resetMaintenanceForm}
                className="px-4 py-2 text-sm text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)]"
              >
                Cancelar
              </button>
              <button 
                onClick={handleSaveMaintenanceItem}
                className="px-4 py-2 text-sm bg-[var(--color-forja-gold)] text-[var(--color-forja-bg)] rounded-xl font-bold"
              >
                {editingMaintenanceId !== null ? 'Salvar' : 'Adicionar'}
              </button>
            </div>
          </div>
        )}

        {maintenances.map(item => (
          <div key={item.id} className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-border)] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-forja-surface)] flex items-center justify-center text-[var(--color-forja-gold)]">
                <Wrench size={20} />
              </div>
              <div>
                <p className="font-semibold text-[var(--color-forja-text)]">{item.name}</p>
                <p className={`text-xs mt-0.5 ${item.daysLeft <= 7 ? 'text-[var(--color-forja-danger)] font-bold' : 'text-[var(--color-forja-text-muted)]'}`}>
                  {item.daysLeft === 0 ? 'Hoje' : item.daysLeft < 0 ? `Atrasado ${Math.abs(item.daysLeft)} dias` : `Em ${item.daysLeft} dias`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={(e) => startEditMaintenanceItem(item, e)}
                className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-gold)] p-1.5 transition-colors"
              >
                <Edit2 size={16} />
              </button>
              <button 
                onClick={(e) => deleteMaintenanceItem(item.id, e)}
                className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-danger)] p-1.5 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {maintenances.length === 0 && !isAddingMaintenance && (
          <div className="text-center py-6 text-[var(--color-forja-text-muted)] text-sm">
            Nenhuma manutenção agendada.
          </div>
        )}
      </div>
    </div>
  );
}

