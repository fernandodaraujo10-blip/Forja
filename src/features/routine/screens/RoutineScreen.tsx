import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2, X, MoreVertical } from 'lucide-react';
import { BottomSheet } from '../../../../.agent/.skill/layout-skill/resources/components/BottomSheet';

export function RoutineScreen() {
  const [blocks, setBlocks] = useState([
    {
      title: 'Bloco da Manhã',
      time: '05:00 - 09:00',
      tasks: [
        { id: 1, label: 'Acordar no primeiro alarme', done: true },
        { id: 2, label: 'Hidratação (500ml)', done: true },
        { id: 3, label: 'Treino de Força', done: true },
        { id: 4, label: 'Leitura Estratégica (20m)', done: false },
      ]
    },
    {
      title: 'Bloco Operacional',
      time: '09:00 - 18:00',
      tasks: [
        { id: 5, label: 'Revisão de Metas do Dia', done: false },
        { id: 6, label: 'Deep Work (2h)', done: false },
        { id: 7, label: 'Alinhamento de Equipe', done: false },
      ]
    },
    {
      title: 'Bloco Noturno',
      time: '19:00 - 22:00',
      tasks: [
        { id: 8, label: 'Jantar Limpo', done: false },
        { id: 9, label: 'Desligar Telas (21:00)', done: false },
        { id: 10, label: 'Planejar Dia Seguinte', done: false },
      ]
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<{ id: number, label: string, done: boolean } | null>(null);
  const [activeBlockIndex, setActiveBlockIndex] = useState<number | null>(null);
  const [taskLabel, setTaskLabel] = useState('');

  const handleToggleTask = (blockIndex: number, taskId: number) => {
    const newBlocks = [...blocks];
    const task = newBlocks[blockIndex].tasks.find(t => t.id === taskId);
    if (task) {
      task.done = !task.done;
      setBlocks(newBlocks);
    }
  };

  const handleOpenAddModal = (blockIndex: number) => {
    setActiveBlockIndex(blockIndex);
    setEditingTask(null);
    setTaskLabel('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (blockIndex: number, task: { id: number, label: string, done: boolean }) => {
    setActiveBlockIndex(blockIndex);
    setEditingTask(task);
    setTaskLabel(task.label);
    setIsModalOpen(true);
  };

  const handleSaveTask = () => {
    if (!taskLabel.trim() || activeBlockIndex === null) return;

    const newBlocks = [...blocks];
    if (editingTask) {
      // Edit
      const taskIndex = newBlocks[activeBlockIndex].tasks.findIndex(t => t.id === editingTask.id);
      if (taskIndex >= 0) {
        newBlocks[activeBlockIndex].tasks[taskIndex].label = taskLabel;
      }
    } else {
      // Add
      const newTask = {
        id: Date.now(),
        label: taskLabel,
        done: false
      };
      newBlocks[activeBlockIndex].tasks.push(newTask);
    }
    setBlocks(newBlocks);
    setIsModalOpen(false);
  };

  const handleDeleteTask = () => {
    if (activeBlockIndex === null || !editingTask) return;
    const newBlocks = [...blocks];
    newBlocks[activeBlockIndex].tasks = newBlocks[activeBlockIndex].tasks.filter(t => t.id !== editingTask.id);
    setBlocks(newBlocks);
    setIsModalOpen(false);
  };

  // Calculate progress
  const totalTasks = blocks.reduce((acc, block) => acc + block.tasks.length, 0);
  const completedTasks = blocks.reduce((acc, block) => acc + block.tasks.filter(t => t.done).length, 0);
  const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="p-5 space-y-6 pb-24">
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-[var(--ft-text)] tracking-tighter">Rotina.</h2>
        <p className="text-[var(--ft-gold)] text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Estruturação e Disciplina</p>
      </div>

      {/* Progress Bar */}
      <div className="glass p-5 rounded-[32px] border border-white/5 shadow-2xl">
        <div className="flex justify-between items-end mb-3">
          <div className="space-y-1">
            <span className="text-[var(--ft-gold)] uppercase tracking-[0.2em] text-[9px] font-black block">Execução do Dia</span>
            <span className="text-[var(--ft-text)] text-sm font-bold opacity-60">{completedTasks} de {totalTasks} tarefas</span>
          </div>
          <span className="text-[var(--ft-gold)] font-black text-2xl tracking-tighter">{progressPercentage}%</span>
        </div>
        <div className="h-2.5 w-full bg-black/20 rounded-full overflow-hidden p-[2px]">
          <div
            className="h-full bg-gradient-to-r from-[var(--ft-hazelnut)] to-[var(--ft-gold)] rounded-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(212,175,55,0.3)]"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Routine Blocks */}
      <div className="space-y-8">
        {blocks.map((block, idx) => (
          <div key={idx} className="space-y-4">
            <div className="flex items-center justify-between pb-1 px-1">
              <h3 className="text-xs font-black text-[var(--ft-gold)] tracking-[0.2em] uppercase">{block.title}</h3>
              <span className="text-[10px] text-[var(--ft-text)] font-black opacity-30 tracking-widest">{block.time}</span>
            </div>
            <div className="space-y-2.5">
              {block.tasks.map(task => (
                <div
                  key={task.id}
                  className={`native-active flex items-center justify-between p-4 rounded-[24px] border transition-all duration-300 ${task.done
                    ? 'bg-transparent border-[var(--ft-gold)]/20 opacity-50'
                    : 'glass border-white/5 shadow-lg'
                    }`}
                >
                  <div
                    className="flex items-center gap-4 flex-1 cursor-pointer"
                    onClick={() => handleToggleTask(idx, task.id)}
                  >
                    <div className={`transition-all duration-300 ${task.done ? 'scale-90 text-[var(--ft-gold)]' : 'text-[var(--ft-text)]/20'}`}>
                      {task.done ? (
                        <CheckCircle2 size={24} strokeWidth={2.5} />
                      ) : (
                        <Circle size={24} strokeWidth={2} />
                      )}
                    </div>
                    <span className={`text-sm font-bold transition-all duration-300 ${task.done ? 'text-[var(--ft-text)]/40 line-through' : 'text-[var(--ft-text)]'}`}>
                      {task.label}
                    </span>
                  </div>
                  <button
                    onClick={() => handleOpenEditModal(idx, task)}
                    className="p-2 -mr-2 text-[var(--ft-text)]/20 hover:text-[var(--ft-gold)] transition-colors"
                  >
                    <MoreVertical size={18} />
                  </button>
                </div>
              ))}

              <button
                onClick={() => handleOpenAddModal(idx)}
                className="native-active w-full flex items-center justify-center gap-2 p-4 rounded-[24px] border border-dashed border-[var(--ft-gold)]/20 text-[var(--ft-gold)]/40 hover:text-[var(--ft-gold)] hover:border-[var(--ft-gold)]/50 transition-all mt-4"
              >
                <Plus size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">Adicionar Rotina</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <BottomSheet
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTask ? 'Editar Rotina' : 'Nova Rotina'}
      >
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="block text-[10px] font-black text-[var(--ft-gold)] uppercase tracking-widest">
              Nome da Rotina
            </label>
            <input
              type="text"
              value={taskLabel}
              onChange={(e) => setTaskLabel(e.target.value)}
              className="w-full bg-[var(--ft-card)] border border-white/5 rounded-[20px] p-4 text-[var(--ft-text)] font-bold focus:outline-none focus:border-[var(--ft-gold)]/50 transition-colors shadow-inner"
              placeholder="Ex: Leitura Estratégica"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveTask();
              }}
            />
          </div>
          <div className="flex gap-3 pt-2">
            {editingTask && (
              <button
                onClick={handleDeleteTask}
                className="native-active flex items-center justify-center w-14 h-14 rounded-[20px] bg-red-500/10 text-red-500 transition-colors border border-red-500/10"
              >
                <Trash2 size={24} />
              </button>
            )}
            <button
              onClick={handleSaveTask}
              className="native-active flex-1 bg-gradient-to-r from-[var(--ft-gold)] to-[var(--ft-hazelnut)] text-[var(--ft-bg)] font-black uppercase tracking-widest py-4 rounded-[20px] shadow-lg shadow-[var(--ft-gold)]/20"
            >
              Confirmar
            </button>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
}
