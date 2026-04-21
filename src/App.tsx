import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { BottomNav, type Tab } from './components/shared/BottomNav';
import { Dashboard } from './pages/Dashboard';
import { Rehab } from './pages/Rehab';
import { Training } from './pages/Training';
import { Nutrition } from './pages/Nutrition';
import { Settings } from './pages/Settings';

const PAGE_TRANSITION = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
  transition: { duration: 0.25, ease: 'easeOut' as const },
};

export default function App() {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [showSettings, setShowSettings] = useState(false);
  const activeKey = showSettings ? 'settings' : tab;

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg-primary text-text-primary antialiased">
        <AnimatePresence mode="wait">
          <motion.div key={activeKey} {...PAGE_TRANSITION}>
            {showSettings ? (
              <Settings onBack={() => setShowSettings(false)} />
            ) : tab === 'dashboard' ? (
              <Dashboard
                onNavigate={setTab}
                onOpenSettings={() => setShowSettings(true)}
              />
            ) : tab === 'rehab' ? (
              <Rehab />
            ) : tab === 'training' ? (
              <Training />
            ) : tab === 'nutrition' ? (
              <Nutrition />
            ) : null}
          </motion.div>
        </AnimatePresence>
        {!showSettings && <BottomNav active={tab} onChange={setTab} />}
      </div>
    </AppProvider>
  );
}
