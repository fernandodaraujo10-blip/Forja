import React, { useState, useMemo } from 'react';
import { ShieldAlert, AlertTriangle, ShieldCheck, Plus, CheckCircle2, Circle, Trash2, X, Edit2, Target, Activity } from 'lucide-react';

interface AddictionItem {
  id: number;
  name: string;
  category: string;
  priority: string;
  done: boolean;
}

export function AddictionsScreen() {
  const categories = [
    { id: 'gatilho', label: 'Gatilhos', icon: AlertTriangle },
    { id: 'estrategia', label: 'Estratégias', icon: ShieldCheck },
    { id: 'meta', label: 'Metas', icon: Target },
    { id: 'recaida', label: 'Recaídas', icon: Activity },
  ];

  const [items, setItems] = useState<AddictionItem[]>([
    { id: 1, name: 'Estresse no trabalho', category: 'gatilho', priority: 'Alta', done: false },
    { id: 2, name: 'Tédio à noite', category: 'gatilho', priority: 'Média', done: false },
    { id: 3, name: '10 min de respiração', category: 'estrategia', priority: 'Alta', done: true },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AddictionItem | null>(null);
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('gatilho');
  const [newItemPriority, setNewItemPriority] = useState('Média');
  
  // Filtro por categoria
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (!activeCategory) return items;
    return items.filter(item => item.category === activeCategory);
  }, [items, activeCategory]);

  const toggleItem = (id: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, done: !item.done } : item
    ));
  };

  const deleteItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
    closeModal();
  };

  const openAddModal = (initialName = '') => {
    setEditingItem(null);
    setNewItemName(initialName);
    setNewItemCategory('gatilho');
    setNewItemPriority('Média');
    setIsModalOpen(true);
  };

  const openEditModal = (item: AddictionItem) => {
    setEditingItem(item);
    setNewItemName(item.name);
    setNewItemCategory(item.category);
    setNewItemPriority(item.priority);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setNewItemName('');
  };

  const handleSaveItem = () => {
    if (!newItemName.trim()) return;

    if (editingItem) {
      // Edit
      setItems(items.map(item => 
        item.id === editingItem.id 
          ? { ...item, name: newItemName, category: newItemCategory, priority: newItemPriority }
          : item
      ));
    } else {
      // Add
      const newItem: AddictionItem = {
        id: Date.now(),
        name: newItemName,
        category: newItemCategory,
        priority: newItemPriority,
        done: false,
      };
      setItems([...items, newItem]);
    }
    closeModal();
  };

  const toggleCategoryFilter = (categoryId: string) => {
    if (activeCategory === categoryId) {
      setActiveCategory(null); // Desmarca se já estiver selecionado
    } else {
      setActiveCategory(categoryId);
    }
  };

  return (
    <div className="p-5 space-y-6 pb-24 h-full flex flex-col relative">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide">Autocontrole.</h2>
        <p className="text-[var(--color-forja-text-muted)] text-sm">Domínio e reconstrução de padrão.</p>
      </div>

      {/* Progresso */}
      <div className="bg-gradient-to-br from-[var(--color-forja-card)] to-[var(--color-forja-surface)] p-6 rounded-2xl border border-[var(--color-forja-border)] flex flex-col items-center text-center relative overflow-hidden">
        <ShieldCheck size={120} className="absolute -right-4 -bottom-4 text-[var(--color-forja-success)] opacity-10" />
        <div className="w-20 h-20 rounded-full bg-[var(--color-forja-success)]/20 border-2 border-[var(--color-forja-success)] flex items-center justify-center mb-4 relative z-10">
          <ShieldAlert size={32} className="text-[var(--color-forja-success)]" />
        </div>
        <h3 className="text-4xl font-bold text-[var(--color-forja-text)] mb-1 relative z-10">45</h3>
        <p className="text-xs text-[var(--color-forja-gold)] uppercase tracking-widest font-bold relative z-10">Dias no Controle</p>
      </div>

      {/* Categorias (Filtros) */}
      <div className="grid grid-cols-4 gap-2">
        {categories.map(cat => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button 
              key={cat.id} 
              onClick={() => toggleCategoryFilter(cat.id)}
              className={`p-2 rounded-xl border flex flex-col items-center text-center gap-1 transition-colors ${
                isActive 
                  ? 'bg-[var(--color-forja-gold)]/10 border-[var(--color-forja-gold)]' 
                  : 'bg-[var(--color-forja-card)] border-[var(--color-forja-border)] hover:border-[var(--color-forja-gold)]/50'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-[var(--color-forja-gold)]' : 'text-[var(--color-forja-text-muted)]'} />
              <span className={`text-[9px] uppercase tracking-wider ${isActive ? 'text-[var(--color-forja-gold)] font-bold' : 'text-[var(--color-forja-text-muted)]'}`}>
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Lista Ativa */}
      <div className="space-y-3 flex-1">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">
            {activeCategory ? `Lista: ${categories.find(c => c.id === activeCategory)?.label}` : 'Lista Completa'}
          </h3>
          {activeCategory && (
            <button 
              onClick={() => setActiveCategory(null)}
              className="text-xs text-[var(--color-forja-gold)]"
            >
              Ver todos
            </button>
          )}
        </div>
        
        {filteredItems.map(item => (
          <div 
            key={item.id} 
            className={`p-4 rounded-xl border flex justify-between items-center transition-colors ${
              item.done 
                ? 'bg-[var(--color-forja-success)]/10 border-[var(--color-forja-success)]/30 opacity-70' 
                : 'bg-[var(--color-forja-card)] border-[var(--color-forja-border)]'
            }`}
          >
            <div 
              className="flex items-center gap-3 flex-1 cursor-pointer"
              onClick={() => toggleItem(item.id)}
            >
              <button className="text-[var(--color-forja-gold)] focus:outline-none">
                {item.done ? (
                  <CheckCircle2 size={20} className="text-[var(--color-forja-success)]" />
                ) : (
                  <Circle size={20} className="text-[var(--color-forja-text-muted)]" />
                )}
              </button>
              <span className={`font-semibold ${item.done ? 'text-[var(--color-forja-text-muted)] line-through' : 'text-[var(--color-forja-text)]'}`}>
                {item.name}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-lg ${
                item.priority === 'Alta' 
                  ? 'bg-[var(--color-forja-danger)]/20 text-[var(--color-forja-danger)]' 
                  : 'bg-[var(--color-forja-surface)] text-[var(--color-forja-text-muted)]'
              }`}>
                {item.priority}
              </span>
              <button 
                onClick={() => openEditModal(item)}
                className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-gold)] p-2 transition-colors"
              >
                <Edit2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {filteredItems.length === 0 && (
          <div className="text-center py-6 text-[var(--color-forja-text-muted)] text-sm">
            Nenhum item encontrado.
          </div>
        )}
      </div>

      {/* Recorrentes */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Itens Recorrentes</h3>
        <div className="flex flex-wrap gap-2">
          {['Ansiedade', 'Cansaço', 'Caminhada', 'Meditação', 'Beber Água'].map(item => (
            <button 
              key={item} 
              onClick={() => openAddModal(item)}
              className="bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-gold)] hover:border-[var(--color-forja-gold)]/50 transition-colors text-xs px-3 py-1.5 rounded-full"
            >
              + {item}
            </button>
          ))}
        </div>
      </div>

      {/* FAB - Botão Flutuante para Adicionar */}
      <button 
        onClick={() => openAddModal()}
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
                <label className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider font-semibold">Nome do Item</label>
                <input
                  type="text"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="Ex: Gatilho, Estratégia..."
                  className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider font-semibold">Categoria</label>
                  <select 
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value)}
                    className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                  >
                    {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider font-semibold">Prioridade</label>
                  <select 
                    value={newItemPriority}
                    onChange={(e) => setNewItemPriority(e.target.value)}
                    className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
                  >
                    <option value="Baixa">Baixa</option>
                    <option value="Média">Média</option>
                    <option value="Alta">Alta</option>
                  </select>
                </div>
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
