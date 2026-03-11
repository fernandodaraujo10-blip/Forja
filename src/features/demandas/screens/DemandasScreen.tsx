import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Mic, MicOff, Loader2, Plus, CheckCircle2, Circle,
  Trash2, Pencil, X, Check, Zap, AlertTriangle,
  Calendar, Clock, RefreshCw, ChevronDown, Tag, ChevronLeft, Save, Play
} from 'lucide-react';
import { extractTasksFromTranscript, ExtractedTask, Priority, Category } from '../services/geminiService';
import { AudioWaveform } from '../components/AudioWaveform';

/* ── Types & Config ───────────────────────────────────────── */
interface DemandSession {
  id: string;
  title: string;
  date: string;
  tasks: ExtractedTask[];
  transcript?: string;
}

type ViewState = 'history' | 'capture' | 'recording' | 'processing' | 'review' | 'session-detail';

const PRIORITY_CFG: Record<Priority, { label: string; color: string; bg: string; dot: string; icon: React.ElementType; order: number }> = {
  alta:  { label: 'Alta Prioridade',  color: 'text-red-400',             bg: 'bg-red-500/10 border-red-500/25',            dot: 'bg-red-400',             icon: AlertTriangle, order: 0 },
  media: { label: 'Média Prioridade', color: 'text-[var(--ft-gold)]',    bg: 'bg-[var(--ft-gold)]/10 border-[var(--ft-gold)]/25', dot: 'bg-[var(--ft-gold)]', icon: Zap,           order: 1 },
  baixa: { label: 'Baixa Prioridade', color: 'text-blue-400',            bg: 'bg-blue-500/10 border-blue-500/25',           dot: 'bg-blue-400',            icon: Calendar,      order: 2 },
};

const CATEGORY_COLORS: Record<Category, string> = {
  'Trabalho': 'text-purple-400 bg-purple-500/10',
  'Pessoal': 'text-green-400 bg-green-500/10',
  'Igreja': 'text-amber-400 bg-amber-500/10',
  'Estudos': 'text-cyan-400 bg-cyan-500/10',
  'Saúde': 'text-pink-400 bg-pink-500/10',
  'Financeiro': 'text-emerald-400 bg-emerald-500/10',
  'Outros': 'text-gray-400 bg-gray-500/10',
};

const SpeechRecognitionAPI =
  (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

/* ── Component ───────────────────────────────────────────── */
export function DemandasScreen() {
  const [view, setView] = useState<ViewState>('history');
  const [sessions, setSessions] = useState<DemandSession[]>([]);
  const [activeSession, setActiveSession] = useState<DemandSession | null>(null);
  
  // Transient states for capture/recording
  const [transcript, setTranscript] = useState('');
  const [currentTasks, setCurrentTasks] = useState<ExtractedTask[]>([]);
  const [error, setError] = useState('');
  const [elapsed, setElapsed] = useState(0);
  
  // UI helper states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');
  const [collapsed, setCollapsed] = useState<Record<Priority, boolean>>({ alta: false, media: false, baixa: false });

  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* ── Persistence ───────────────────────────────────────── */
  useEffect(() => {
    const saved = localStorage.getItem('forja_demand_sessions');
    if (saved) setSessions(JSON.parse(saved));
  }, []);

  const saveToStorage = (newSessions: DemandSession[]) => {
    setSessions(newSessions);
    localStorage.setItem('forja_demand_sessions', JSON.stringify(newSessions));
  };

  /* ── Recording Logic ───────────────────────────────────── */
  useEffect(() => {
    if (view === 'recording') {
      setElapsed(0);
      timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [view]);

  const startRecording = useCallback(() => {
    if (!SpeechRecognitionAPI) {
      setError('Seu navegador não suporta reconhecimento de voz.');
      return;
    }
    setError('');
    setTranscript('');
    const rec = new SpeechRecognitionAPI();
    rec.lang = 'pt-BR';
    rec.continuous = true;
    rec.interimResults = true;
    let final = '';
    rec.onresult = (e: any) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const chunk = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += chunk + ' ';
        else interim = chunk;
      }
      setTranscript(final + interim);
    };
    rec.onerror = (e: any) => { setError(`Erro: ${e.error}`); setView('capture'); };
    rec.start();
    recognitionRef.current = rec;
    setView('recording');
  }, []);

  const stopAndProcess = useCallback(async () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    if (!transcript.trim()) { setError('Nenhuma fala detectada.'); setView('capture'); return; }

    setView('processing');
    try {
      const extracted = await extractTasksFromTranscript(transcript);
      setCurrentTasks(extracted);
      setView('review');
    } catch (err: any) {
      setError(err.message ?? 'Erro ao processar.');
      setView('capture');
    }
  }, [transcript]);

  /* ── Session Management ────────────────────────────────── */
  const saveSession = () => {
    const now = new Date();
    const newSession: DemandSession = {
      id: Date.now().toString(),
      title: `Demanda - ${now.toLocaleDateString('pt-BR', { weekday: 'long' })}`,
      date: now.toLocaleString('pt-BR'),
      tasks: currentTasks,
      transcript: transcript
    };
    saveToStorage([newSession, ...sessions]);
    setView('history');
    setCurrentTasks([]);
    setTranscript('');
  };

  const deleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    saveToStorage(sessions.filter(s => s.id !== id));
  };

  const openSessionDetail = (session: DemandSession) => {
    setActiveSession(session);
    setView('session-detail');
  };

  const updateSessionTasks = (updatedTasks: ExtractedTask[]) => {
    if (!activeSession) return;
    const updated = { ...activeSession, tasks: updatedTasks };
    setActiveSession(updated);
    saveToStorage(sessions.map(s => s.id === updated.id ? updated : s));
  };

  /* ── Task Actions (Used in Review and Detail) ──────────── */
  const toggleTask = (tasksList: ExtractedTask[], id: number) => 
    tasksList.map(t => t.id === id ? { ...t, status: (t.status === 'concluida' ? 'pendente' : 'concluida') as 'pendente' | 'concluida' } : t);

  const removeTask = (tasksList: ExtractedTask[], id: number) => 
    tasksList.filter(t => t.id !== id);

  const priorities = (['alta', 'media', 'baixa'] as Priority[]);

  /* ════════════════════════════════════════════════════════
     VIEWS
  ════════════════════════════════════════════════════════ */

  /* ── 1. HISTORY (Default) ─────────────────────────────── */
  if (view === 'history') return (
    <div className="flex flex-col min-h-full px-5 pt-4 pb-28">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black text-[var(--ft-text)] tracking-tighter">Demandas.</h2>
          <p className="text-[10px] text-[var(--ft-gold)] font-bold uppercase tracking-widest mt-1">Histórico de Sessões</p>
        </div>
        <button
          onClick={() => setView('capture')}
          className="native-active flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--ft-gold)] text-[#1a1008] font-black uppercase tracking-widest text-[10px] shadow-lg shadow-[var(--ft-gold)]/20"
        >
          <Mic size={14} strokeWidth={2.5} />
          Nova Demanda
        </button>
      </div>

      <div className="space-y-4">
        {sessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-30 text-center">
            <Mic size={48} className="mb-4" />
            <p className="text-sm font-medium">Nenhuma demanda gravada.<br/>Comece agora clicando no botão acima.</p>
          </div>
        ) : (
          sessions.map(s => (
            <div
              key={s.id}
              onClick={() => openSessionDetail(s)}
              className="native-active glass rounded-3xl p-5 border border-white/5 relative group"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-base font-black text-[var(--ft-text)] line-clamp-1">{s.title}</h3>
                  <p className="text-[10px] text-white/30 font-bold uppercase tracking-tighter">{s.date}</p>
                </div>
                <button 
                  onClick={(e) => deleteSession(s.id, e)}
                  className="p-2 opacity-0 group-hover:opacity-100 text-white/20 hover:text-red-400 transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {priorities.map(p => {
                    const count = s.tasks.filter(t => t.priority === p).length;
                    if (count === 0) return null;
                    return (
                      <div key={p} className={`${PRIORITY_CFG[p].dot} w-3 h-3 rounded-full border border-[var(--ft-bg)]`} />
                    );
                  })}
                </div>
                <span className="text-xs text-white/40 font-semibold">{s.tasks.length} tarefas identificadas</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  /* ── 2. CAPTURE & RECORDING ──────────────────────────── */
  if (view === 'capture' || view === 'recording') return (
    <div className="flex flex-col min-h-full px-5 pt-4 pb-28">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => setView('history')} className="native-active p-2 -ml-2 text-white/40 hover:text-white transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h2 className="text-xl font-black text-[var(--ft-text)] tracking-tighter">Registrar por Voz.</h2>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-8 py-10">
        <div className="text-center space-y-3 px-4">
          <p className="text-sm text-[var(--ft-text)]/70 leading-relaxed max-w-[280px] mx-auto">
            {view === 'capture' 
              ? "Diga tudo que precisa fazer hoje ou nesta semana. A IA organizará tudo automaticamente."
              : "Estou te ouvindo... Toque novamente para encerrar."}
          </p>
          {view === 'recording' && (
            <p className="text-xs text-red-400 font-bold uppercase tracking-[0.3em] font-mono">
              {String(Math.floor(elapsed / 60)).padStart(2, '0')}:{String(elapsed % 60).padStart(2, '0')}
            </p>
          )}
        </div>

        {/* Visualizer / Pulse */}
        <div className="relative flex items-center justify-center w-full h-40">
          {view === 'recording' && (
             <div className="absolute inset-0 flex items-center justify-center opacity-40">
                <AudioWaveform isRecording={true} />
             </div>
          )}
          
          <button
            onClick={view === 'capture' ? startRecording : stopAndProcess}
            className={`
              relative z-10 w-28 h-28 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 active:scale-90
              ${view === 'capture' 
                ? 'bg-gradient-to-br from-[var(--ft-gold)] to-[var(--ft-hazelnut)] shadow-[var(--ft-gold)]/30' 
                : 'bg-red-500 shadow-red-500/30 ring-8 ring-red-500/10'}
            `}
          >
            {view === 'capture' ? <Mic size={40} className="text-[#1a1008]" /> : <MicOff size={40} className="text-white" />}
          </button>
        </div>

        {view === 'recording' && transcript && (
          <div className="w-full glass rounded-3xl p-5 border border-white/5 animate-fade-in">
             <p className="text-[10px] text-[var(--ft-gold)] font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                Capturando
             </p>
             <p className="text-sm text-[var(--ft-text)]/60 italic line-clamp-3 leading-relaxed">"{transcript}..."</p>
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center mb-4">
          {error}
        </div>
      )}
    </div>
  );

  /* ── 3. PROCESSING ───────────────────────────────────── */
  if (view === 'processing') return (
    <div className="flex flex-col items-center justify-center min-h-full px-8 pb-28 gap-6">
      <div className="w-24 h-24 rounded-full bg-[var(--ft-gold)]/10 flex items-center justify-center border border-[var(--ft-gold)]/20 animate-pulse">
        <Loader2 size={40} className="text-[var(--ft-gold)] animate-spin" />
      </div>
      <div className="text-center space-y-2">
        <h2 className="text-xl font-black text-[var(--ft-text)]">Organizando suas demandas...</h2>
        <p className="text-sm text-[var(--ft-text)]/40">O Gemini está filtrando e priorizando tudo.</p>
      </div>
    </div>
  );

  /* ── 4. REVIEW (After processing) ────────────────────── */
  if (view === 'review' || view === 'session-detail') {
    const isDetail = view === 'session-detail';
    const activeTasks = isDetail ? (activeSession?.tasks || []) : currentTasks;
    const title = isDetail ? activeSession?.title : "Revisar Demandas";
    const subtitle = isDetail ? activeSession?.date : "Lista gerada pela IA";

    const updateTasksLocal = (updater: (ts: ExtractedTask[]) => ExtractedTask[]) => {
      if (isDetail) {
         updateSessionTasks(updater(activeTasks));
      } else {
         setCurrentTasks(updater(activeTasks));
      }
    };

    return (
      <div className="flex flex-col min-h-full">
        {/* Header */}
        <div className="px-5 pt-4 pb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <button onClick={() => setView('history')} className="native-active p-2 -ml-2 text-white/40">
                <ChevronLeft size={24} />
             </button>
             <div>
                <h2 className="text-xl font-black text-[var(--ft-text)] tracking-tighter line-clamp-1">{title}</h2>
                <p className="text-[10px] text-[var(--ft-gold)] font-bold uppercase tracking-widest leading-none mt-1">{subtitle}</p>
             </div>
          </div>
          {!isDetail && (
            <button
               onClick={saveSession}
               className="native-active flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--ft-gold)] text-[#1a1008] font-black uppercase tracking-widest text-[10px]"
            >
               <Save size={14} strokeWidth={2.5} />
               Salvar
            </button>
          )}
        </div>

        {/* Task List */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-28 space-y-6">
           {priorities.map(priority => {
              const cfg = PRIORITY_CFG[priority];
              const Icon = cfg.icon;
              const items = activeTasks.filter(t => t.priority === priority);
              if (items.length === 0) return null;
              const isCollapsed = collapsed[priority];

              return (
                <div key={priority} className="space-y-3">
                  <button
                    onClick={() => setCollapsed(c => ({ ...c, [priority]: !c[priority] }))}
                    className="native-active w-full flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                       <Icon size={14} className={cfg.color} />
                       <span className={`text-[11px] font-black uppercase tracking-[0.2em] ${cfg.color}`}>{cfg.label}</span>
                    </div>
                    <ChevronDown size={14} className={`text-white/20 transition-transform ${isCollapsed ? '-rotate-90' : ''}`} />
                  </button>

                  {!isCollapsed && (
                    <div className="space-y-3">
                      {items.map(task => (
                        <div key={task.id} className={`glass rounded-3xl border p-4 transition-all ${task.status === 'concluida' ? 'opacity-40' : cfg.bg}`}>
                          <div className="flex items-start gap-4">
                             <button 
                                onClick={() => updateTasksLocal(ts => toggleTask(ts, task.id))}
                                className="native-active shrink-0 mt-1"
                             >
                                {task.status === 'concluida' ? <CheckCircle2 size={24} className="text-[var(--ft-gold)]" /> : <Circle size={24} className={cfg.color} />}
                             </button>
                             <div className="flex-1 min-w-0">
                                <p className={`text-sm font-bold leading-snug mb-2 ${task.status === 'concluida' ? 'line-through' : 'text-white'}`}>
                                   {task.title}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                   <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-full ${CATEGORY_COLORS[task.category]}`}>
                                      {task.category}
                                   </span>
                                   <span className="text-[9px] text-white/30 font-bold uppercase tracking-widest px-2 py-1 rounded-full border border-white/5">
                                      {task.suggestedDate}
                                   </span>
                                </div>
                             </div>
                             <button 
                                onClick={() => updateTasksLocal(ts => removeTask(ts, task.id))}
                                className="native-active p-2 -mr-2 text-white/10 hover:text-red-400 transition-colors"
                             >
                                <Trash2 size={16} />
                             </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
           })}
        </div>
      </div>
    );
  }

  return null;
}
