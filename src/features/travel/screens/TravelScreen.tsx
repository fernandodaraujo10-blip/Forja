import React, { useState, useMemo } from 'react';
import { Plus, Plane, MapPin, Globe, Mountain, Sun, CheckCircle2, Circle, Trash2, X, Edit2 } from 'lucide-react';

interface TravelItem {
  id: number;
  name: string;
  category: string;
  priority: string;
  done: boolean;
}

export function TravelScreen() {
  const categories = [
    { id: 'nacionais', label: 'Nacionais', icon: MapPin },
    { id: 'internacionais', label: 'Internacionais', icon: Globe },
    { id: 'aventura', label: 'Aventura', icon: Mountain },
    { id: 'relaxamento', label: 'Relaxamento', icon: Sun },
  ];

  const [items, setItems] = useState<TravelItem[]>([
    { id: 1, name: 'Passagens compradas', category: 'internacionais', priority: 'Alta', done: true },
    { id: 2, name: 'Reserva do hotel', category: 'internacionais', priority: 'Alta', done: true },
    { id: 3, name: 'Seguro viagem', category: 'internacionais', priority: 'Média', done: false },
    { id: 4, name: 'Mala pronta', category: 'internacionais', priority: 'Alta', done: false },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TravelItem | null>(null);
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('internacionais');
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
    setNewItemCategory('internacionais');
    setNewItemPriority('Média');
    setIsModalOpen(true);
  };

  const openEditModal = (item: TravelItem) => {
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
      const newItem: TravelItem = {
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
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide">Lar.</h2>
          <p className="text-[var(--color-forja-text-muted)] text-sm">Planejamento e exploração.</p>
        </div>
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
              className={`p-3 rounded-xl border flex flex-col items-center text-center gap-2 transition-colors ${
                isActive 
                  ? 'bg-[var(--color-forja-gold)]/10 border-[var(--color-forja-gold)]' 
                  : 'bg-[var(--color-forja-card)] border-[var(--color-forja-border)] hover:border-[var(--color-forja-gold)]/50'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-[var(--color-forja-gold)]' : 'text-[var(--color-forja-text-muted)]'} />
              <span className={`text-[10px] uppercase tracking-wider ${isActive ? 'text-[var(--color-forja-gold)] font-bold' : 'text-[var(--color-forja-text-muted)]'}`}>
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
          {['Passagens', 'Hotel', 'Seguro', 'Mala', 'Roteiro'].map(item => (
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
                  placeholder="Ex: Passagens, Hotel..."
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
