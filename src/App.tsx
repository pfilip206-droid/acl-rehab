import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { BottomNav, type Tab } from './components/shared/BottomNav';
import { Dashboard } from './pages/Dashboard';
import { Rehab } from './pages/Rehab';
import { Training } from './pages/Training';
import { Nutrition } from './pages/Nutrition';
import { Settings } from './pages/Settings';

export default function App() {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [showSettings, setShowSettings] = useState(false);

  return (
    <AppProvider>
      <div className="min-h-screen bg-white text-gray-900">
        {showSettings ? (
          <Settings onBack={() => setShowSettings(false)} />
        ) : (
          <>
            {tab === 'dashboard' && (
              <Dashboard
                onNavigate={setTab}
                onOpenSettings={() => setShowSettings(true)}
              />
            )}
            {tab === 'rehab' && <Rehab />}
            {tab === 'training' && <Training />}
            {tab === 'nutrition' && <Nutrition />}
            <BottomNav active={tab} onChange={setTab} />
          </>
        )}
      </div>
    </AppProvider>
  );
}
