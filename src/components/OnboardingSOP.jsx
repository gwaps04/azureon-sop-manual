import React from 'react';

const OnboardingSOP = () => {
  return (
    <div className="container-fluid p-4">
      
      {/* Page Header */}
      <h2 className="fw-bold text-primary mb-4">2. Onboarding SOP: Integration</h2>

      <div className="row g-4">
        
        {/* --- PART 1: VIDEO & CONFIG --- */}
        <div className="col-12 col-xl-8">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-white fw-bold">
              Part #1: CloseBot Configuration
            </div>
            <div className="card-body">
              
              {/* Responsive Video Container */}
              <div className="ratio ratio-16x9 mb-3">
                <iframe 
                  src="https://www.loom.com/embed/5200ccde53ff40da9d784479a3abdabd" 
                  title="CloseBot SOP Integration Video" 
                  allowFullScreen
                ></iframe>
              </div>

              <h6 className="fw-bold mt-4">Configuration Note:</h6>
              <p className="card-text text-secondary">
                This video guides you through configuring the connection between the Client's GoHighLevel (GHL) account and CloseBot.
              </p>

              <hr className="my-4" />

              <h6 className="fw-bold">Required Tags:</h6>
              <p className="small text-muted mb-2">
                Select these exact tags for the client's CloseBot setup:
              </p>
              {/* Image Placeholder - You can replace the src with your actual image file later */}
              <img 
                src="https://placehold.co/600x300/e9ecef/495057?text=Insert+CloseBot+Tags+Screenshot+Here" 
                alt="CloseBot Tags Selection" 
                className="img-fluid border rounded"
              />
            </div>
          </div>
        </div>

        {/* --- PART 2: RESOURCES & ALERTS --- */}
        <div className="col-12 col-xl-4">
          
          {/* External Links Card */}
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-white fw-bold">
              Part #2: Resources
            </div>
            <div className="list-group list-group-flush">
              <a 
                href="https://www.skool.com/azureon-internal-3169/classroom/1d1ce571?md=e5a263b0d1f948d5a941e853732b704b" 
                target="_blank" 
                rel="noopener noreferrer"
                className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
              >
                Skool Classroom
                <span className="badge bg-primary rounded-pill">&rarr;</span>
              </a>
              <a 
                href="https://docs.closebot.com/en/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
              >
                CloseBot Help Docs
                <span className="badge bg-secondary rounded-pill">&rarr;</span>
              </a>
            </div>
          </div>

          {/* CAUTION SECTION */}
          <div className="alert alert-warning border-warning shadow-sm" role="alert">
            <h5 className="alert-heading fw-bold">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              Critical Reminder
            </h5>
            <p className="mb-0">
              After CloseBot Integration is complete, proceed immediately to:
            </p>
            <ol className="mt-2 mb-3 fw-bold">
              <li>HOT Prospector</li>
              <li>A2P Registration Process</li>
            </ol>
            <hr />
            <p className="mb-0 small text-danger fw-bold">
              CAUTION: Always check if the client is US or Australian before proceeding. Follow the specific SOP for their region.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OnboardingSOP;