import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import { AppProvider } from './context/AppContext';

// Views
import DashboardView from './components/views/DashboardView';
import DispensingView from './components/views/DispensingView';
import ClinicalView from './components/views/ClinicalView';
import PrivateView from './components/views/PrivateView';
import CostsView from './components/views/CostsView';
import AssumptionsView from './components/views/AssumptionsView';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView setActiveTab={setActiveTab} />;
      case 'dispensing':
        return <DispensingView />;
      case 'clinical':
        return <ClinicalView />;
      case 'private':
        return <PrivateView />;
      case 'costs':
        return <CostsView />;
      case 'assumptions':
        return <AssumptionsView />;
      default:
        return <div>Select a view</div>;
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
