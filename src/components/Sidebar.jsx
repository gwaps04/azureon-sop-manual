import React from 'react';
import './Sidebar.css'; // IMPORT THE NEW STYLES

const Sidebar = ({ onNavigate, currentPage }) => {
  // Helper function to determine if a link is active
  // We check if the 'currentPage' prop matches the button's key
  const isActive = (pageName) => currentPage === pageName ? 'active' : '';

  return (
    // Applied 'custom-sidebar' class here
    <nav className="custom-sidebar min-vh-100 p-3 d-flex flex-column">
      
      {/* Brand / Title Area */}
      <div 
        className="mb-5 px-2 pt-2" 
        style={{cursor: 'pointer'}} 
        onClick={() => onNavigate('cover')}
      >
        <h5 className="text-primary fw-bold mb-1">
          Azureon SOP
        </h5>
        <span className="text-secondary small fw-semibold text-uppercase ls-1">
          Stage One: Onboarding
        </span>
      </div>

      {/* Navigation Links */}
      <div className="nav flex-column flex-grow-1">
        
        {/* LINK 1 (External) */}
        <a 
          href="https://docs.google.com/document/d/1gIvcNiyl2H4qLbGStKFXnvPUhjDXLAU9uhhkYeSlLD0/edit?tab=t.t3mqkk2rewzt#heading=h.g15xdmfodqqh" 
          target="_blank" 
          rel="noopener noreferrer"
          className="custom-nav-link text-decoration-none d-flex align-items-center"
        >
          <span className="me-2">1.</span> 
          Backend Onboarding Process
        </a>

        {/* LINK 2 */}
        <button 
          className={`custom-nav-link text-start w-100 btn border-0 ${isActive('onboarding-sop')}`}
          onClick={() => onNavigate('onboarding-sop')}
        >
          <span className="me-2">2.</span>
          Onboarding SOP: Integration
        </button>

        {/* LINK 3 (Disabled) */}
        <button className="custom-nav-link text-start w-100 btn border-0" disabled>
          <span className="me-2">3.</span>
          CloseBot SOP Integration
        </button>

        {/* LINK 4 */}
        <button 
          className={`custom-nav-link text-start w-100 btn border-0 ${isActive('hot-prospector')}`}
          onClick={() => onNavigate('hot-prospector')}
        >
          <span className="me-2">4.</span>
          HOT Prospector / Power Dialer
        </button>

        {/* LINK 5 */}
        <button 
          className={`custom-nav-link text-start w-100 btn border-0 ${isActive('a2p-registration')}`}
          onClick={() => onNavigate('a2p-registration')}
        >
          <span className="me-2">5.</span>
          A2P Registration
        </button>

        {/* LINK 6 */}
        <button 
          className={`custom-nav-link text-start w-100 btn border-0 ${isActive('spam-checker')}`}
          onClick={() => onNavigate('spam-checker')}
        >
          <span className="me-2">6.</span>
          Spam Checker
        </button>

      </div>

      {/* Footer Area (Optional polish) */}
      <div className="mt-auto p-3 text-center text-muted small border-top">
         v1.0.0
      </div>

    </nav>
  );
};

export default Sidebar;