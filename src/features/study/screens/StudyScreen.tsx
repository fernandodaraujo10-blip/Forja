import React, { useState } from 'react';
import { BookOpen, PlayCircle, CheckCircle2, Circle, Plus, Trash2, Edit2 } from 'lucide-react';

interface StudySession {
  id: number;
  title: string;
  time: string;
  type: string;
  done: boolean;
}

export function StudyScreen() {
  const [sessions, setSessions] = useState<StudySession[]>([
    { id: 1, title: 'Liderança e Gestão', time: '45m', type: 'Leitura', done: true },
    { id: 2, title: 'Curso de React Native', time: '1h 30m', type: 'Vídeo', done: false },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('');
  const [newType, setNewType] = useState('Leitura');

  const toggleSession = (id: number) => {
    setSessions(sessions.map(session => 
      session.id === id ? { ...session, done: !session.done } : session
    ));
  };

  const deleteSession = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSessions(sessions.filter(session => session.id !== id));
  };

  const startEditSession = (session: StudySession, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId(session.id);
    setNewTitle(session.title);
    setNewTime(session.time);
    setNewType(session.type);
    setIsAdding(true);
  };

  const handleSaveSession = () => {
    if (newTitle.trim()) {
      if (editingId !== null) {
        setSessions(sessions.map(session => 
          session.id === editingId ? {
            ...session,
            title: newTitle,
            time: newTime || '-',
            type: newType,
          } : session
        ));
      } else {
        const newSession: StudySession = {
          id: Date.now(),
          title: newTitle,
          time: newTime || '-',
          type: newType,
          done: false,
        };
        setSessions([...sessions, newSession]);
      }
      resetForm();
    }
  };

  const resetForm = () => {
    setNewTitle('');
    setNewTime('');
    setNewType('Leitura');
    setIsAdding(false);
    setEditingId(null);
  };

  return (
    <div className="p-5 space-y-6 pb-24 h-full flex flex-col relative overflow-y-auto">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-[var(--color-forja-text)] tracking-wide">Lar.</h2>
        <p className="text-[var(--color-forja-text-muted)] text-sm">Estudos.</p>
      </div>

      {/* Meta da Semana */}
      <div className="bg-[var(--color-forja-card)] p-5 rounded-2xl border border-[var(--color-forja-border)]">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Meta Semanal</span>
          <span className="text-sm font-bold text-[var(--color-forja-gold)]">3h / 5h</span>
        </div>
        <div className="h-2 w-full bg-[var(--color-forja-surface)] rounded-full overflow-hidden mb-4">
          <div className="h-full bg-[var(--color-forja-gold)] w-[60%] rounded-full" />
        </div>
        <div className="flex gap-2">
          {['Negócios', 'Tecnologia', 'Fé'].map(tema => (
            <span key={tema} className="bg-[var(--color-forja-surface)] text-[var(--color-forja-text-muted)] text-[10px] uppercase tracking-wider px-2 py-1 rounded-lg border border-[var(--color-forja-border)]">
              {tema}
            </span>
          ))}
        </div>
      </div>

      {/* Add/Edit Session Form */}
      {isAdding && (
        <div className="bg-[var(--color-forja-card)] p-4 rounded-xl border border-[var(--color-forja-gold)]/50 space-y-3">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Título do estudo..."
            className="w-full bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
            autoFocus
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              placeholder="Tempo (ex: 45m)"
              className="bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)]"
            />
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value)}
              className="bg-[var(--color-forja-surface)] border border-[var(--color-forja-border)] rounded-xl p-3 text-[var(--color-forja-text)] focus:outline-none focus:border-[var(--color-forja-gold)] appearance-none"
            >
              <option value="Leitura">Leitura</option>
              <option value="Vídeo">Vídeo</option>
              <option value="Áudio">Áudio</option>
              <option value="Prática">Prática</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button 
              onClick={resetForm}
              className="px-4 py-2 text-sm text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-text)]"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSaveSession}
              className="px-4 py-2 text-sm bg-[var(--color-forja-gold)] text-[var(--color-forja-bg)] rounded-xl font-bold"
            >
              {editingId !== null ? 'Salvar' : 'Adicionar'}
            </button>
          </div>
        </div>
      )}

      {/* Sessões */}
      <div className="space-y-3 flex-1">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-semibold text-[var(--color-forja-text-muted)] uppercase tracking-wider">Sessões de Estudo</h3>
          {!isAdding && (
            <button 
              onClick={() => setIsAdding(true)}
              className="text-[var(--color-forja-gold)] text-sm font-medium flex items-center gap-1 hover:text-[var(--color-forja-bronze)] transition-colors"
            >
              <Plus size={16} /> Adicionar
            </button>
          )}
        </div>
        {sessions.map(session => (
          <div 
            key={session.id} 
            className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
              session.done 
                ? 'bg-[var(--color-forja-success)]/10 border-[var(--color-forja-success)]/30 opacity-80' 
                : 'bg-[var(--color-forja-card)] border-[var(--color-forja-border)] hover:border-[var(--color-forja-gold)]/30'
            }`}
            onClick={() => toggleSession(session.id)}
          >
            <div className="flex items-center gap-3">
              <button className="text-[var(--color-forja-gold)] focus:outline-none shrink-0">
                {session.done ? (
                  <CheckCircle2 size={24} className="text-[var(--color-forja-success)]" />
                ) : (
                  <Circle size={24} className="text-[var(--color-forja-text-muted)]" />
                )}
              </button>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${session.done ? 'bg-[var(--color-forja-success)]/20 text-[var(--color-forja-success)]' : 'bg-[var(--color-forja-surface)] text-[var(--color-forja-gold)]'}`}>
                {session.type === 'Leitura' ? <BookOpen size={20} /> : <PlayCircle size={20} />}
              </div>
              <div>
                <p className={`font-semibold ${session.done ? 'text-[var(--color-forja-text-muted)] line-through' : 'text-[var(--color-forja-text)]'}`}>{session.title}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-[var(--color-forja-gold)] font-mono">{session.time}</span>
                  <span className="text-[10px] text-[var(--color-forja-text-muted)] uppercase tracking-wider">{session.type}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button 
                onClick={(e) => startEditSession(session, e)}
                className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-gold)] p-1.5 transition-colors"
              >
                <Edit2 size={16} />
              </button>
              <button 
                onClick={(e) => deleteSession(session.id, e)}
                className="text-[var(--color-forja-text-muted)] hover:text-[var(--color-forja-danger)] p-1.5 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {sessions.length === 0 && (
          <div className="text-center py-6 text-[var(--color-forja-text-muted)] text-sm">
            Nenhuma sessão de estudo planejada.
          </div>
        )}
      </div>
    </div>
  );
}
