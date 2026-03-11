import React, { useState, useMemo } from 'react';
import { Plus, ArrowUpRight, ArrowDownRight, Wallet, MoreVertical, Trash2, X } from 'lucide-react';

type TransactionType = 'income' | 'expense';

interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
}

const initialTransactions: Transaction[] = [
  { id: '1', title: 'Salário', amount: 15000, type: 'income', category: 'Salário', date: '2023-10-01' },
  { id: '2', title: 'Aluguel', amount: 2500, type: 'expense', category: 'Moradia', date: '2023-10-05' },
  { id: '3', title: 'Supermercado', amount: 800, type: 'expense', category: 'Alimentação', date: '2023-10-10' },
];

export function FinanceScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<Transaction>>({
    title: '',
    amount: 0,
    type: 'expense',
    category: '',
    date: new Date().toISOString().split('T')[0]
  });

  const incomes = useMemo(() => transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0), [transactions]);
  const expenses = useMemo(() => transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0), [transactions]);
  const balance = incomes - expenses;

  const filteredTransactions = useMemo(() => {
    if (filter === 'all') return transactions;
    return transactions.filter(t => t.type === filter);
  }, [transactions, filter]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const handleOpenModal = (transaction?: Transaction) => {
    if (transaction) {
      setEditingTransaction(transaction);
      setFormData(transaction);
    } else {
      setEditingTransaction(null);
      setFormData({
        title: '',
        amount: 0,
        type: 'expense',
        category: '',
        date: new Date().toISOString().split('T')[0]
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.amount || !formData.category || !formData.date) return;

    if (editingTransaction) {
      setTransactions(transactions.map(t => t.id === editingTransaction.id ? { ...formData, id: t.id } as Transaction : t));
    } else {
      setTransactions([...transactions, { ...formData, id: Date.now().toString() } as Transaction]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
    handleCloseModal();
  };

  return (
    <div className="p-5 space-y-6 pb-24">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide">Finanças.</h2>
          <p className="text-[var(--color-forja-text-muted)] text-sm">Controle e construção de riqueza.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="w-10 h-10 bg-[var(--color-forja-card)] border border-[var(--color-forja-border)] rounded-xl flex items-center justify-center text-[var(--color-forja-gold)] hover:border-[var(--color-forja-gold)]/50 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Resumo */}
      <div className="bg-[var(--color-forja-card)] p-5 rounded-2xl border border-[var(--color-forja-border)]">
        <div 
          className="cursor-pointer"
          onClick={() => setFilter('all')}
        >
          <p className="text-xs text-[var(--color-forja-text-muted)] uppercase tracking-wider mb-1">Saldo Atual</p>
          <h3 className="text-3xl font-bold text-[var(--color-forja-text)] mb-4">{formatCurrency(balance)}</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[var(--color-forja-border)]">
          <div 
            className={`cursor-pointer p-2 rounded-lg transition-colors ${filter === 'income' ? 'bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)]' : 'hover:bg-[var(--color-forja-surface)]/50 border border-transparent'}`}
            onClick={() => setFilter(filter === 'income' ? 'all' : 'income')}
          >
            <div className="flex items-center gap-1 text-[var(--color-forja-success)] mb-1">
              <ArrowUpRight size={16} />
              <span className="text-xs uppercase tracking-wider">Receitas</span>
            </div>
            <p className="font-semibold text-[var(--color-forja-text)]">{formatCurrency(incomes)}</p>
          </div>
          <div 
            className={`cursor-pointer p-2 rounded-lg transition-colors ${filter === 'expense' ? 'bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)]' : 'hover:bg-[var(--color-forja-surface)]/50 border border-transparent'}`}
            onClick={() => setFilter(filter === 'expense' ? 'all' : 'expense')}
          >
            <div className="flex items-center gap-1 text-[var(--color-forja-danger)] mb-1">
              <ArrowDownRight size={16} />
              <span className="text-xs uppercase tracking-wider">Despesas</span>
            </div>
            <p className="font-semibold text-[var(--color-forja-text)]">{formatCurrency(expenses)}</p>
          </div>
        </div>
      </div>

      {/* Lista de Transações */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">
            {filter === 'all' ? 'Todas as Transações' : filter === 'income' ? 'Receitas' : 'Despesas'}
          </h3>
        </div>
        
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-8 text-[var(--color-forja-text-muted)]">
            Nenhuma transação encontrada.
          </div>
        ) : (
          filteredTransactions.map(transaction => (
            <div 
              key={transaction.id} 
              className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-border)] flex justify-between items-center cursor-pointer hover:border-[var(--color-forja-gold)]/30 transition-colors"
              onClick={() => handleOpenModal(transaction)}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-forja-surface)] ${transaction.type === 'income' ? 'text-[var(--color-forja-success)]' : 'text-[var(--color-forja-danger)]'}`}>
                  {transaction.type === 'income' ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-forja-text)]">{transaction.title}</p>
                  <p className="text-xs mt-0.5 text-[var(--color-forja-text-muted)]">{transaction.category} • {new Date(transaction.date).toLocaleDateString('pt-BR')}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <p className={`font-bold ${transaction.type === 'income' ? 'text-[var(--color-forja-success)]' : 'text-[var(--color-forja-text)]'}`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal de Transação */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[var(--color-forja-card)] w-full max-w-md rounded-2xl border border-[var(--color-forja-border)] overflow-hidden animate-in slide-in-from-bottom-4 sm:slide-in-from-bottom-0 sm:zoom-in-95">
            <div className="flex justify-between items-center p-4 border-b border-[var(--color-forja-border)]">
              <h3 className="text-lg font-bold text-[var(--color-forja-text)]">
                {editingTransaction ? 'Editar Transação' : 'Nova Transação'}
              </h3>
              <button 
                onClick={handleCloseModal}
                className="p-2 text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)] transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-4 space-y-4">
              {/* Tipo */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'income' })}
                  className={`p-3 rounded-xl border font-semibold flex items-center justify-center gap-2 transition-colors ${
                    formData.type === 'income' 
                      ? 'bg-[var(--color-forja-success)]/10 border-[var(--color-forja-success)] text-[var(--color-forja-success)]' 
                      : 'bg-[var(--color-forja-surface)] border-[var(--color-forja-border)] text-[var(--color-forja-text-muted)]'
                  }`}
                >
                  <ArrowUpRight size={18} />
                  Receita
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'expense' })}
                  className={`p-3 rounded-xl border font-semibold flex items-center justify-center gap-2 transition-colors ${
                    formData.type === 'expense' 
                      ? 'bg-[var(--color-forja-danger)]/10 border-[var(--color-forja-danger)] text-[var(--color-forja-danger)]' 
                      : 'bg-[var(--color-forja-surface)] border-[var(--color-forja-border)] text-[var(--color-forja-text-muted)]'
                  }`}
                >
                  <ArrowDownRight size={18} />
                  Despesa
                </button>
              </div>

              {/* Valor */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Valor (R$)</label>
                <input 
                  type="number" 
                  step="0.01"
                  min="0"
                  required
                  value={formData.amount || ''}
                  onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
                  className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)] transition-colors"
                  placeholder="0,00"
                />
              </div>

              {/* Título */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Título</label>
                <input 
                  type="text" 
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)] transition-colors"
                  placeholder="Ex: Salário, Aluguel, Mercado..."
                />
              </div>

              {/* Categoria */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Categoria</label>
                <input 
                  type="text" 
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)] transition-colors"
                  placeholder="Ex: Alimentação, Moradia..."
                />
              </div>

              {/* Data */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Data</label>
                <input 
                  type="date" 
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)] transition-colors"
                />
              </div>

              {/* Ações */}
              <div className="flex gap-3 pt-4">
                {editingTransaction && (
                  <button
                    type="button"
                    onClick={() => handleDelete(editingTransaction.id)}
                    className="p-3 bg-[var(--color-forja-danger)]/10 text-[var(--color-forja-danger)] rounded-xl border border-[var(--color-forja-danger)]/20 hover:bg-[var(--color-forja-danger)]/20 transition-colors flex items-center justify-center"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 bg-[var(--color-forja-gold)] text-[var(--color-forja-bg)] font-bold rounded-xl p-3 hover:bg-[var(--color-forja-gold)]/90 transition-colors"
                >
                  {editingTransaction ? 'Salvar Alterações' : 'Adicionar Transação'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
