import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2, X, MoreVertical, Briefcase, Building2, ListChecks } from 'lucide-react';

type Task = { id: number; label: string; done: boolean };
type Block = { id: number; title: string; tasks: Task[] };
type Category = 'Empresa' | 'Empreendimentos' | 'Tarefas';

export function TrabalhoScreen({ defaultCategory = 'Empresa' }: { defaultCategory?: Category }) {
    const [activeCategory, setActiveCategory] = useState<Category>(defaultCategory);
    const [data, setData] = useState<Record<Category, Block[]>>({
        'Empresa': [
            { id: 1, title: 'Geral', tasks: [{ id: 101, label: 'Relatório Mensal', done: false }] },
            { id: 2, title: 'Estratégico', tasks: [{ id: 102, label: 'Planejamento Q2', done: true }] }
        ],
        'Empreendimentos': [
            { id: 3, title: 'Projeto Alpha', tasks: [{ id: 103, label: 'Análise de Viabilidade', done: false }] }
        ],
        'Tarefas': [
            { id: 4, title: 'Backlog', tasks: [{ id: 104, label: 'Responder E-mails', done: false }] }
        ]
    });

    const [modalType, setModalType] = useState<'task' | 'block' | null>(null);
    const [editingItem, setEditingItem] = useState<{ blockId: number; taskId?: number } | null>(null);
    const [inputValue, setInputValue] = useState('');

    const currentBlocks = data[activeCategory];

    const handleToggleTask = (blockId: number, taskId: number) => {
        const newData = { ...data };
        const block = newData[activeCategory].find(b => b.id === blockId);
        if (block) {
            const task = block.tasks.find(t => t.id === taskId);
            if (task) task.done = !task.done;
        }
        setData(newData);
    };

    const handleSave = () => {
        if (!inputValue.trim()) return;

        const newData = { ...data };
        if (modalType === 'block') {
            if (editingItem) {
                const block = newData[activeCategory].find(b => b.id === editingItem.blockId);
                if (block) block.title = inputValue;
            } else {
                newData[activeCategory].push({ id: Date.now(), title: inputValue, tasks: [] });
            }
        } else if (modalType === 'task' && editingItem) {
            const block = newData[activeCategory].find(b => b.id === editingItem.blockId);
            if (block) {
                if (editingItem.taskId) {
                    const task = block.tasks.find(t => t.id === editingItem.taskId);
                    if (task) task.label = inputValue;
                } else {
                    block.tasks.push({ id: Date.now(), label: inputValue, done: false });
                }
            }
        }
        setData(newData);
        closeModal();
    };

    const handleDelete = () => {
        if (!editingItem) return;
        const newData = { ...data };
        if (modalType === 'block') {
            newData[activeCategory] = newData[activeCategory].filter(b => b.id !== editingItem.blockId);
        } else if (modalType === 'task') {
            const block = newData[activeCategory].find(b => b.id === editingItem.blockId);
            if (block) {
                block.tasks = block.tasks.filter(t => t.id !== editingItem.taskId);
            }
        }
        setData(newData);
        closeModal();
    };

    const openModal = (type: 'task' | 'block', blockId: number, item?: Task | Block) => {
        setModalType(type);
        setEditingItem({ blockId, taskId: (item as Task)?.id });
        setInputValue(item ? (type === 'block' ? (item as Block).title : (item as Task).label) : '');
        setModalType(type);
    };

    const closeModal = () => {
        setModalType(null);
        setEditingItem(null);
        setInputValue('');
    };

    const categories: { id: Category; icon: any; label: string }[] = [
        { id: 'Empresa', icon: Building2, label: 'Empresa' },
        { id: 'Empreendimentos', icon: Briefcase, label: 'Projetos' },
        { id: 'Tarefas', icon: ListChecks, label: 'Tarefas' }
    ];

    return (
        <div className="p-5 space-y-6 pb-24 min-h-full">
            <div className="space-y-1">
                <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide">Trabalho.</h2>
                <p className="text-[var(--color-forja-text-muted)] text-sm">Hierarquia profissional completa.</p>
            </div>

            {/* Category Tabs */}
            <div className="flex bg-[var(--color-forja-card)] p-1 rounded-2xl border border-[var(--color-forja-border)]">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 rounded-xl transition-all duration-300 ${activeCategory === cat.id
                                ? 'bg-gradient-to-r from-[var(--color-forja-gold)] to-[var(--color-forja-bronze)] text-[var(--color-forja-bg)] shadow-lg'
                                : 'text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)]'
                            }`}
                    >
                        <cat.icon size={18} />
                        <span className="text-xs font-bold uppercase tracking-wider hidden xs:inline">{cat.label}</span>
                    </button>
                ))}
            </div>

            <div className="space-y-6">
                {currentBlocks.map((block) => (
                    <div key={block.id} className="space-y-3">
                        <div className="flex items-center justify-between border-b border-[var(--color-forja-border)] pb-2">
                            <div className="flex items-center gap-2">
                                <h3 className="text-lg font-semibold text-[var(--color-forja-text)] tracking-wide uppercase">{block.title}</h3>
                                <button
                                    onClick={() => openModal('block', block.id, block)}
                                    className="p-1 text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-gold)]"
                                >
                                    <MoreVertical size={14} />
                                </button>
                            </div>
                            <span className="text-[10px] text-[var(--color-forja-gold)] font-bold bg-[var(--color-forja-gold)]/10 px-2 py-0.5 rounded-full">
                                {block.tasks.length} TAREFAS
                            </span>
                        </div>

                        <div className="space-y-2">
                            {block.tasks.map(task => (
                                <div
                                    key={task.id}
                                    className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${task.done
                                            ? 'bg-[var(--color-forja-success)]/10 border-[var(--color-forja-success)]/30'
                                            : 'bg-[var(--color-forja-card)] border-[var(--color-forja-border)] hover:border-[var(--color-forja-gold)]/50'
                                        }`}
                                >
                                    <div
                                        className="flex items-center gap-3 flex-1 cursor-pointer"
                                        onClick={() => handleToggleTask(block.id, task.id)}
                                    >
                                        {task.done ? (
                                            <CheckCircle2 size={18} className="text-[var(--color-forja-success)] shrink-0" />
                                        ) : (
                                            <Circle size={18} className="text-[var(--color-forja-text-muted)] shrink-0" />
                                        )}
                                        <span className={`text-sm ${task.done ? 'text-[var(--color-forja-text-muted)] line-through' : 'text-[var(--color-forja-text)]'}`}>
                                            {task.label}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => openModal('task', block.id, task)}
                                        className="p-2 -mr-2 text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-gold)] transition-colors"
                                    >
                                        <MoreVertical size={16} />
                                    </button>
                                </div>
                            ))}

                            <button
                                onClick={() => openModal('task', block.id)}
                                className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-[var(--color-forja-border)] text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-gold)] hover:border-[var(--color-forja-gold)]/50 transition-colors mt-2"
                            >
                                <Plus size={16} />
                                <span className="text-sm font-semibold uppercase tracking-wide">Nova Tarefa</span>
                            </button>
                        </div>
                    </div>
                ))}

                <button
                    onClick={() => setModalType('block')}
                    className="w-full bg-[var(--color-forja-card)] border border-[var(--color-forja-gold)]/30 p-4 rounded-xl flex items-center justify-center gap-2 text-[var(--color-forja-gold)] hover:bg-[var(--color-forja-gold)]/10 transition-colors shadow-lg shadow-[var(--color-forja-gold)]/5"
                >
                    <Plus size={20} />
                    <span className="font-bold uppercase tracking-widest text-sm">Novo Bloco</span>
                </button>
            </div>

            {/* Modal */}
            {modalType && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
                        <div className="p-4 border-b border-[var(--color-forja-border)] flex justify-between items-center">
                            <h3 className="text-lg font-bold text-[var(--color-forja-text)]">
                                {editingItem ? 'Editar' : 'Novo'} {modalType === 'block' ? 'Bloco' : 'Tarefa'}
                            </h3>
                            <button onClick={closeModal} className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)] transition-colors">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-5 space-y-5">
                            <div>
                                <label className="block text-xs font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-2">
                                    Nome do {modalType === 'block' ? 'Bloco' : 'Item'}
                                </label>
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    className="w-full bg-[var(--color-forja-card)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)] transition-colors"
                                    placeholder={modalType === 'block' ? "Ex: Estratégico" : "Ex: Enviar proposta"}
                                    autoFocus
                                    onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); }}
                                />
                            </div>
                            <div className="flex gap-3 pt-2">
                                {editingItem && (
                                    <button
                                        onClick={handleDelete}
                                        className="flex items-center justify-center p-3 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-500/10 transition-colors"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                )}
                                <button
                                    onClick={handleSave}
                                    className="flex-1 bg-[var(--color-forja-gold)] text-[var(--color-forja-background)] font-bold py-3 px-4 rounded-xl hover:bg-[var(--color-forja-bronze)] transition-colors"
                                >
                                    Salvar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
