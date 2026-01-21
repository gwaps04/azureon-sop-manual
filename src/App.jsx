import { useState } from 'react';
import Sidebar from './components/Sidebar';
import CoverPage from './components/CoverPage';
import OnboardingSOP from './components/OnboardingSOP';
import HotProspector from './components/HotProspector';
import A2PRegistration from './components/A2PRegistration';
import SpamChecker from './components/SpamChecker';
import './App.css';

function App() {
  // 1. STATE: Keeps track of which page is currently active
  const [currentPage, setCurrentPage] = useState('cover');

  // 2. HELPER: Decides which component to show based on state
  const renderContent = () => {
    switch(currentPage) {
      case 'cover':
        return <CoverPage />;
      case 'onboarding-sop':
        return <OnboardingSOP />;
      case 'hot-prospector':
        return <HotProspector />;
      case 'a2p-registration':
        return <A2PRegistration />;
      case 'spam-checker':
        return <SpamChecker />;
      default:
        return <CoverPage />;
    }
  };

  return (
    <div className="container-fluid">
      <div className="row">
        
        {/* LEFT COLUMN: Sidebar 
            - We pass 'setCurrentPage' so the sidebar buttons can change the page.
            - We pass 'currentPage' so the sidebar knows which button to highlight blue.
        */}
        <div className="col-md-3 col-lg-2 p-0 d-none d-md-block">
          <Sidebar 
            onNavigate={setCurrentPage} 
            currentPage={currentPage} 
          />
        </div>

        {/* RIGHT COLUMN: Main Content Area */}
        <main className="col-12 col-md-9 col-lg-10 p-0 bg-light min-vh-100">
          {renderContent()}
        </main>

      </div>
    </div>
  );
}

export default App;