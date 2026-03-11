import React, { useState } from 'react';
import { Heart, Activity, Pill, Calendar, CheckCircle2, Circle, Plus, Trash2, Edit2, X } from 'lucide-react';

interface HealthItem {
  id: number;
  name: string;
  description: string;
  done: boolean;
}

export function HealthScreen() {
  const [items, setItems] = useState<HealthItem[]>([
    { id: 1, name: 'Vitamina D', description: 'Após o almoço', done: true },
    { id: 2, name: 'Beber Água', description: '2 Litros', done: false },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<HealthItem | null>(null);
  const [newItemName, setNewItemName] = useState('');
  const [newItemDescription, setNewItemDescription] = useState('');

  const toggleItem = (id: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, done: !item.done } : item
    ));
  };

  const deleteItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
    closeModal();
  };

  const openAddModal = () => {
    setEditingItem(null);
    setNewItemName('');
    setNewItemDescription('');
    setIsModalOpen(true);
  };

  const openEditModal = (item: HealthItem) => {
    setEditingItem(item);
    setNewItemName(item.name);
    setNewItemDescription(item.description);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setNewItemName('');
    setNewItemDescription('');
  };

  const handleSaveItem = () => {
    if (!newItemName.trim()) return;

    if (editingItem) {
      setItems(items.map(item => 
        item.id === editingItem.id 
          ? { ...item, name: newItemName, description: newItemDescription }
          : item
      ));
    } else {
      const newItem: HealthItem = {
        id: Date.now(),
        name: newItemName,
        description: newItemDescription,
        done: false,
      };
      setItems([...items, newItem]);
    }
    closeModal();
  };

  return (
    <div className="p-5 space-y-6 pb-24 h-full flex flex-col relative overflow-y-auto">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide">Lar.</h2>
        <p className="text-[var(--color-forja-text-muted)] text-sm">Saúde.</p>
      </div>

      {/* Como você está hoje? */}
      <div className="bg-[var(--color-forja-card)] p-5 rounded-2xl border border-[var(--color-forja-border)] text-center">
        <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-4">Como você está hoje?</h3>
        <div className="flex justify-center gap-4">
          <button className="flex-1 py-3 rounded-xl border border-[var(--color-forja-success)]/30 bg-[var(--color-forja-success)]/10 text-[var(--color-forja-success)] font-bold uppercase tracking-wider hover:bg-[var(--color-forja-success)]/20 transition-colors">
            Bem
          </button>
          <button className="flex-1 py-3 rounded-xl border border-[var(--color-forja-border)] bg-[var(--color-forja-surface)] text-[var(--color-forja-text-muted)] font-bold uppercase tracking-wider hover:bg-[var(--color-forja-border)] transition-colors">
            Normal
          </button>
          <button className="flex-1 py-3 rounded-xl border border-[var(--color-forja-danger)]/30 bg-[var(--color-forja-danger)]/10 text-[var(--color-forja-danger)] font-bold uppercase tracking-wider hover:bg-[var(--color-forja-danger)]/20 transition-colors">
            Mal
          </button>
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { icon: Calendar, label: 'Consulta' },
          { icon: Pill, label: 'Remédio' },
          { icon: Activity, label: 'Exame' },
          { icon: Heart, label: 'Pressão' },
        ].map((action, i) => {
          const Icon = action.icon;
          return (
            <div key={i} className="bg-[var(--color-forja-card)] p-3 rounded-xl border border-[var(--color-forja-border)] flex flex-col items-center text-center gap-2 hover:border-[var(--color-forja-gold)]/50 cursor-pointer transition-colors">
              <Icon size={20} className="text-[var(--color-forja-gold)]" />
              <span className="text-[10px] text-[var(--color-forja-text-muted)] uppercase tracking-wider">{action.label}</span>
            </div>
          );
        })}
      </div>

      {/* Lista de Saúde */}
      <div className="space-y-3 flex-1">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Acompanhamento</h3>
        </div>
        
        {items.map(item => (
          <div 
            key={item.id} 
            className={`p-4 rounded-xl border flex justify-between items-center transition-colors ${
              item.done 
                ? 'bg-[var(--color-forja-success)]/10 border-[var(--color-forja-success)]/30 opacity-70' 
                : 'bg-[var(--color-forja-card)] border-[var(--color-forja-border)] hover:border-[var(--color-forja-gold)]/30'
            }`}
          >
            <div 
              className="flex items-center gap-3 flex-1 cursor-pointer"
              onClick={() => toggleItem(item.id)}
            >
              <button className="text-[var(--color-forja-gold)] focus:outline-none">
                {item.done ? (
                  <CheckCircle2 size={24} className="text-[var(--color-forja-success)]" />
                ) : (
                  <Circle size={24} className="text-[var(--color-forja-text-muted)]" />
                )}
              </button>
              <div>
                <p className={`font-semibold ${item.done ? 'text-[var(--color-forja-text-muted)] line-through' : 'text-[var(--color-forja-text)]'}`}>
                  {item.name}
                </p>
                {item.description && (
                  <p className="text-xs text-[var(--color-forja-text-muted)] mt-0.5">{item.description}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {item.done && <span className="text-xs font-bold text-[var(--color-forja-success)] uppercase tracking-wider mr-2">Feito</span>}
              <button 
                onClick={() => openEditModal(item)}
                className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-gold)] p-1.5 transition-colors"
              >
                <Edit2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="text-center py-6 text-[var(--color-forja-text-muted)] text-sm">
            Nenhum item adicionado.
          </div>
        )}
      </div>

      {/* FAB - Botão Flutuante para Adicionar */}
      <button 
        onClick={openAddModal}
        className="absolute bottom-6 right-6 w-14 h-14 bg-[var(--color-forja-gold)] text-[var(--color-forja-bg)] rounded-full flex items-center justify-center shadow-lg shadow-[var(--color-forja-gold)]/20 hover:scale-105 transition-transform z-10"
      >
        <Plus size={24} />
      </button>

      {/* Modal Adicionar/Editar */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[var(--color-forja-card)] border border-[var(--color-forja-border)] rounded-2xl w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-[var(--color-forja-border)] flex justify-between items-center">
              <h3 className="font-bold text-[var(--color-forja-text)]">
                {editingItem ? 'Editar Item' : 'Novo Item'}
              </h3>
              <button onClick={closeModal} className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)]">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider font-semibold">Nome</label>
                <input
                  type="text"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="Ex: Vitamina D, Beber Água..."
                  className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                  autoFocus
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider font-semibold">Descrição (Opcional)</label>
                <input
                  type="text"
                  value={newItemDescription}
                  onChange={(e) => setNewItemDescription(e.target.value)}
                  placeholder="Ex: Após o almoço, 2 Litros..."
                  className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                />
              </div>
            </div>

            <div className="p-4 border-t border-[var(--color-forja-border)] flex gap-3">
              {editingItem && (
                <button 
                  onClick={() => deleteItem(editingItem.id)}
                  className="px-4 py-3 bg-[var(--color-forja-danger)]/10 text-[var(--color-forja-danger)] rounded-xl font-bold flex items-center justify-center hover:bg-[var(--color-forja-danger)]/20 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              )}
              <button 
                onClick={handleSaveItem}
                disabled={!newItemName.trim()}
                className="flex-1 py-3 bg-[var(--color-forja-gold)] text-[var(--color-forja-bg)] rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editingItem ? 'Salvar Alterações' : 'Adicionar Item'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

