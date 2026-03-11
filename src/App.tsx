import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { ModuleId } from './types/common.types';
import { Drawer } from './components/Drawer';
import { BottomNav } from './components/BottomNav';
import { WelcomeScreen } from './screens/Welcome/WelcomeScreen';
import { DashboardScreen } from './features/dashboard/screens/DashboardScreen';
import { RoutineScreen } from './features/routine/screens/RoutineScreen';
import { EvolutionScreen } from './features/evolution/screens/EvolutionScreen';
import { MissionsScreen } from './features/missions/screens/MissionsScreen';
import { ProfileScreen } from './screens/Profile/ProfileScreen';
import { TrabalhoScreen } from './features/trabalho/screens/TrabalhoScreen';
import { HabitsScreen } from './features/habits/screens/HabitsScreen';
import { FinanceScreen } from './features/finance/screens/FinanceScreen';
import { BaseScreen } from './features/base/screens/BaseScreen';
import { NutritionScreen } from './features/nutrition/screens/NutritionScreen';
import { WorkoutScreen } from './features/workout/screens/WorkoutScreen';
import { PersonalImageScreen } from './features/personal-image/screens/PersonalImageScreen';
import { StudyScreen } from './features/study/screens/StudyScreen';
import { HealthScreen } from './features/health/screens/HealthScreen';
import { SleepScreen } from './features/sleep/screens/SleepScreen';
import { HobbiesScreen } from './features/hobbies/screens/HobbiesScreen';
import { AddictionsScreen } from './features/addictions/screens/AddictionsScreen';
import { TravelScreen } from './features/travel/screens/TravelScreen';
import { BonusScreen } from './features/bonus/screens/BonusScreen';
import { PlaceholderScreen } from './components/layout/PlaceholderScreen';
import { NativeDemoScreen } from './features/native_demo/NativeDemoScreen';
import { DemandasScreen } from './features/demandas/screens/DemandasScreen';
import { SafeContainer } from '../.agent/.skill/layout-skill/resources/components/SafeContainer';
import { NativeHeader } from '../.agent/.skill/layout-skill/resources/components/NativeHeader';
import '../.agent/.skill/layout-skill/resources/styles/native.css';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'app'>('welcome');
  const [activeModule, setActiveModule] = useState<ModuleId>('demandas');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  if (currentScreen === 'welcome') {
    return <WelcomeScreen onEnter={() => setCurrentScreen('app')} />;
  }

  const renderContent = () => {
    switch (activeModule) {
      case 'painel': return <DashboardScreen />;
      case 'rotina': return <RoutineScreen />;
      case 'evolucao': return <EvolutionScreen />;
      case 'missoes': return <MissionsScreen />;
      case 'perfil': return <ProfileScreen onSelectModule={setActiveModule} theme={theme} setTheme={setTheme} />;
      case 'habitos': return <HabitsScreen />;
      case 'financas': return <FinanceScreen />;
      case 'base': return <BaseScreen />;
      case 'nutricao': return <NutritionScreen />;
      case 'treino': return <WorkoutScreen />;
      case 'imagem_pessoal': return <PersonalImageScreen />;
      case 'estudo': return <StudyScreen />;
      case 'saude': return <HealthScreen />;
      case 'sono': return <SleepScreen />;
      case 'hobbies': return <HobbiesScreen />;
      case 'vicios': return <AddictionsScreen />;
      case 'viagens': return <TravelScreen />;
      case 'bonus': return <BonusScreen />;
      case 'trabalho': return <TrabalhoScreen defaultCategory="Empreendimentos" />;
      case 'empresa': return <TrabalhoScreen defaultCategory="Empresa" />;
      case 'native_demo': return <NativeDemoScreen />;
      case 'demandas': return <DemandasScreen />;
      case 'palavra':
      case 'oracao':
      case 'jejum':
      case 'livros':
        return <PlaceholderScreen moduleId={activeModule} />;
      default: return <PlaceholderScreen moduleId={activeModule} />;
    }
  };

  return (
    <SafeContainer className="max-w-md mx-auto relative shadow-2xl overflow-hidden border-x border-[var(--ft-border)]">
      {/* Top Bar - FerTaise Native Header */}
      <NativeHeader
        title="Forja"
        leftAction={(
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="p-2 -ml-2 text-[var(--ft-text)] hover:text-[var(--ft-gold)] transition-colors native-active"
          >
            <Menu size={24} />
          </button>
        )}
        rightAction={(
          <button
            onClick={() => setActiveModule('perfil')}
            className="w-8 h-8 rounded-full bg-[var(--ft-card)] border border-[var(--ft-gold)]/30 flex items-center justify-center overflow-hidden hover:border-[var(--ft-gold)] transition-colors native-active shadow-sm"
          >
            <span className="text-xs text-[var(--ft-gold)] font-bold">CM</span>
          </button>
        )}
      />

      {/* Main Content Area - Optimized for Scroll */}
      <main className="flex-1 overflow-y-auto no-scrollbar relative mb-20 pb-safe">
        <div className="min-h-full">
          {renderContent()}
        </div>
      </main>

      {/* Bottom Navigation - Persistente z-1000 */}
      <BottomNav activeModule={activeModule} onSelectModule={setActiveModule} />

      {/* Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeModule={activeModule}
        onSelectModule={setActiveModule}
      />
    </SafeContainer>
  );
}
