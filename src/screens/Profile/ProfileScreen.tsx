import { User, Settings, Shield, LogOut, ChevronRight, Sun, Moon } from 'lucide-react';
import { ModuleId } from '../../types/common.types';
import { InstallApp } from '../../../.agent/.skill/layout-skill/resources/components/InstallApp';

interface ProfileScreenProps {
  onSelectModule: (id: ModuleId) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}

export function ProfileScreen({ onSelectModule, theme, setTheme }: ProfileScreenProps) {
  return (
    <div className="p-6 space-y-8 pb-32 h-full flex flex-col">
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-[var(--ft-text)] tracking-tighter">Perfil.</h2>
        <p className="text-[var(--ft-gold)] text-xs font-bold uppercase tracking-widest opacity-80">Identidade e Configurações</p>
      </div>

      <div className="glass p-8 rounded-[40px] flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--ft-gold)]/5 to-transparent pointer-events-none" />
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[var(--ft-gold)] to-[var(--ft-hazelnut)] p-1 mb-4 shadow-xl">
          <div className="w-full h-full rounded-full bg-[var(--ft-bg)] flex items-center justify-center">
            <User size={40} className="text-[var(--ft-gold)]" />
          </div>
        </div>
        <h3 className="text-2xl font-black text-[var(--ft-text)] tracking-tight">COMANDANTE</h3>
        <p className="text-[var(--ft-gold)] text-[10px] tracking-[0.3em] font-black uppercase mt-1">Forjador de Elite</p>
      </div>

      <div className="space-y-3">
        <h4 className="text-[10px] font-black text-[var(--ft-gold)] uppercase tracking-[0.2em] ml-4">Preferências</h4>

        <div className="glass rounded-[32px] overflow-hidden">
          <button className="native-active w-full p-5 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-[var(--ft-text)]">
                <Settings size={20} />
              </div>
              <span className="text-sm font-bold text-[var(--ft-text)]">Configurações</span>
            </div>
            <ChevronRight size={18} className="text-[var(--ft-gold)]/40" />
          </button>
          <div className="h-[1px] bg-white/5 mx-5" />
          <button className="native-active w-full p-5 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-[var(--ft-text)]">
                <Shield size={20} />
              </div>
              <span className="text-sm font-bold text-[var(--ft-text)]">Privacidade</span>
            </div>
            <ChevronRight size={18} className="text-[var(--ft-gold)]/40" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-[10px] font-black text-[var(--ft-gold)] uppercase tracking-[0.2em] ml-4">Visual FerTaise</h4>
        <div className="glass p-2 rounded-[32px] grid grid-cols-2 gap-2">
          <button
            onClick={() => setTheme('light')}
            className={`native-active p-4 rounded-[24px] flex flex-col items-center gap-2 transition-all ${theme === 'light' ? 'bg-[var(--ft-gold)] text-[var(--ft-dark-choco)] shadow-lg scale-100' : 'text-[var(--ft-text)]/40 hover:bg-white/5'}`}
          >
            <Sun size={20} weight={theme === 'light' ? 'fill' : 'regular'} />
            <span className="text-[10px] font-black uppercase tracking-widest">Claro</span>
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`native-active p-4 rounded-[24px] flex flex-col items-center gap-2 transition-all ${theme === 'dark' ? 'bg-[var(--ft-gold)] text-[var(--ft-dark-choco)] shadow-lg scale-100' : 'text-[var(--ft-text)]/40 hover:bg-white/5'}`}
          >
            <Moon size={20} />
            <span className="text-[10px] font-black uppercase tracking-widest">Escuro</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-[10px] font-black text-[var(--ft-gold)] uppercase tracking-[0.2em] ml-4">Plataforma</h4>
        <div className="glass rounded-[32px] p-2">
          <InstallApp />
        </div>
      </div>

      <div className="mt-auto pt-8">
        <button className="native-active w-full glass p-5 rounded-[32px] flex items-center justify-center gap-3 text-red-500/80 border-red-500/10 shadow-lg shadow-red-500/5">
          <LogOut size={20} />
          <span className="text-xs font-black uppercase tracking-[0.2em]">Encerrar Sessão</span>
        </button>
      </div>
    </div>
  );
}
