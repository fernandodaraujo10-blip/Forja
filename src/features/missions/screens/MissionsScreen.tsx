import React, { useState } from 'react';
import { Plus, Clock, MoreVertical, CheckCircle2, Circle, Trash2, X } from 'lucide-react';
import { BottomSheet } from '../../../../.agent/.skill/layout-skill/resources/components/BottomSheet';

interface Mission {
  id: number;
  title: string;
  time: string;
  type: string;
  completed: boolean;
}

export function MissionsScreen() {
  const [missions, setMissions] = useState<Mission[]>([
    { id: 1, title: 'Reunião de Alinhamento Q3', time: '10:00', type: 'Trabalho', completed: false },
    { id: 2, title: 'Treino de Força (Costas)', time: '12:30', type: 'Corpo', completed: true },
    { id: 3, title: 'Revisão Financeira Semanal', time: '18:00', type: 'Finanças', completed: false },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMission, setEditingMission] = useState<Mission | null>(null);

  // Form states
  const [missionTitle, setMissionTitle] = useState('');
  const [missionTime, setMissionTime] = useState('');
  const [missionType, setMissionType] = useState('Geral');

  const toggleMission = (id: number) => {
    setMissions(missions.map(m =>
      m.id === id ? { ...m, completed: !m.completed } : m
    ));
  };

  const handleOpenAddModal = () => {
    setEditingMission(null);
    setMissionTitle('');
    setMissionTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    setMissionType('Geral');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (mission: Mission) => {
    setEditingMission(mission);
    setMissionTitle(mission.title);
    setMissionTime(mission.time);
    setMissionType(mission.type);
    setIsModalOpen(true);
  };

  const handleSaveMission = () => {
    if (!missionTitle.trim()) return;

    if (editingMission) {
      // Edit
      setMissions(missions.map(m =>
        m.id === editingMission.id
          ? { ...m, title: missionTitle, time: missionTime, type: missionType }
          : m
      ));
    } else {
      // Add
      const newMission: Mission = {
        id: Date.now(),
        title: missionTitle,
        time: missionTime || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: missionType || 'Geral',
        completed: false
      };
      setMissions([...missions, newMission]);
    }
    setIsModalOpen(false);
  };

  const handleDeleteMission = () => {
    if (!editingMission) return;
    setMissions(missions.filter(m => m.id !== editingMission.id));
    setIsModalOpen(false);
  };

  const completedCount = missions.filter(m => m.completed).length;
  const pendingCount = missions.length - completedCount;

  return (
    <div className="p-6 space-y-8 pb-32 h-full flex flex-col relative">
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-[var(--ft-text)] tracking-tighter">Missões.</h2>
        <p className="text-[var(--ft-gold)] text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Compromissos e Execução</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass p-5 rounded-[32px] border border-white/5 shadow-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent pointer-events-none" />
          <p className="text-3xl font-black text-[var(--ft-text)] tracking-tighter">{pendingCount}</p>
          <p className="text-[9px] text-[var(--ft-text)]/40 uppercase tracking-[0.2em] font-black mt-1">Pendentes</p>
        </div>
        <div className="glass p-5 rounded-[32px] border border-white/5 shadow-xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--ft-gold)]/10 to-transparent pointer-events-none" />
          <p className="text-3xl font-black text-[var(--ft-gold)] tracking-tighter">{completedCount}</p>
          <p className="text-[9px] text-[var(--ft-gold)]/40 uppercase tracking-[0.2em] font-black mt-1">Concluídas</p>
        </div>
      </div>

      {/* List */}
      <div className="space-y-4 flex-1">
        <h3 className="text-[10px] font-black text-[var(--ft-gold)] uppercase tracking-[0.2em] ml-1">Hoje</h3>
        <div className="space-y-3">
          {missions.map(mission => (
            <div
              key={mission.id}
              className={`native-active glass p-5 rounded-[28px] border transition-all duration-300 flex items-center justify-between group ${mission.completed
                  ? 'border-[var(--ft-gold)]/10 opacity-40'
                  : 'border-white/5 shadow-lg'
                }`}
            >
              <div
                className="flex items-start gap-4 flex-1 cursor-pointer"
                onClick={() => toggleMission(mission.id)}
              >
                <div className={`mt-0.5 transition-all duration-300 ${mission.completed ? 'text-[var(--ft-gold)] scale-90' : 'text-[var(--ft-text)]/20'}`}>
                  {mission.completed ? (
                    <CheckCircle2 size={22} strokeWidth={2.5} />
                  ) : (
                    <Circle size={22} strokeWidth={2} />
                  )}
                </div>
                <div>
                  <p className={`text-sm font-bold transition-colors ${mission.completed ? 'text-[var(--ft-text)]/40 line-through font-medium' : 'text-[var(--ft-text)]'}`}>
                    {mission.title}
                  </p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <div className="flex items-center gap-1 text-[10px] text-[var(--ft-gold)] font-black tracking-widest bg-[var(--ft-gold)]/10 px-2 py-0.5 rounded-full">
                      <Clock size={10} />
                      <span className="font-mono">{mission.time}</span>
                    </div>
                    <span className="text-[9px] text-[var(--ft-text)]/40 uppercase tracking-widest font-black">{mission.type}</span>
                  </div>
                </div>
              </div>
              <button
                className="text-[var(--ft-text)]/20 hover:text-[var(--ft-gold)] p-2 -mr-2 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenEditModal(mission);
                }}
              >
                <MoreVertical size={18} />
              </button>
            </div>
          ))}
        </div>

        {missions.length === 0 && (
          <div className="text-center py-12 glass rounded-[32px] border border-dashed border-white/5">
            <p className="text-[10px] font-black text-[var(--ft-text)]/20 uppercase tracking-[0.2em]">Nenhuma missão estratégica para hoje</p>
          </div>
        )}
      </div>

      {/* FAB - Premium Gold */}
      <button
        onClick={handleOpenAddModal}
        className="native-active fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-br from-[var(--ft-gold)] to-[var(--ft-hazelnut)] rounded-full flex items-center justify-center shadow-2xl shadow-[var(--ft-gold)]/30 z-[900]"
      >
        <Plus size={28} className="text-[var(--ft-bg)]" strokeWidth={3} />
      </button>

      {/* Mission BottomSheet */}
      <BottomSheet
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingMission ? 'Editar Missão' : 'Nova Missão Estratégica'}
      >
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="block text-[10px] font-black text-[var(--ft-gold)] uppercase tracking-widest">
              Objetivo da Missão
            </label>
            <input
              type="text"
              value={missionTitle}
              onChange={(e) => setMissionTitle(e.target.value)}
              className="w-full bg-[var(--ft-card)] border border-white/5 rounded-[20px] p-4 text-[var(--ft-text)] font-bold focus:outline-none focus:border-[var(--ft-gold)]/50 transition-colors shadow-inner"
              placeholder="Ex: Reunião Executiva Q3"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveMission();
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="block text-[10px] font-black text-[var(--ft-gold)] uppercase tracking-widest">
                Horário
              </label>
              <input
                type="time"
                value={missionTime}
                onChange={(e) => setMissionTime(e.target.value)}
                className="w-full bg-[var(--ft-card)] border border-white/5 rounded-[20px] p-4 text-[var(--ft-text)] font-bold focus:outline-none focus:border-[var(--ft-gold)]/50 transition-colors shadow-inner"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-[10px] font-black text-[var(--ft-gold)] uppercase tracking-widest">
                Esfera
              </label>
              <div className="relative">
                <select
                  value={missionType}
                  onChange={(e) => setMissionType(e.target.value)}
                  className="w-full bg-[var(--ft-card)] border border-white/5 rounded-[20px] p-4 pt-4.5 text-[var(--ft-text)] font-bold focus:outline-none focus:border-[var(--ft-gold)]/50 transition-colors shadow-inner appearance-none"
                >
                  <option value="Geral">Geral</option>
                  <option value="Trabalho">Trabalho</option>
                  <option value="Corpo">Corpo</option>
                  <option value="Finanças">Finanças</option>
                  <option value="Estudos">Estudos</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            {editingMission && (
              <button
                onClick={handleDeleteMission}
                className="native-active flex items-center justify-center w-14 h-14 rounded-[20px] bg-red-500/10 text-red-500 transition-colors border border-red-500/10"
                title="Abortar Missão"
              >
                <Trash2 size={24} />
              </button>
            )}
            <button
              onClick={handleSaveMission}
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
