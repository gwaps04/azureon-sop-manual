import React from 'react';

const CoverPage = () => {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6 text-center">
            
            <div className="mb-5">
               <img 
                 src="https://placehold.co/150x150?text=Azureon" 
                 alt="Azureon Logo" 
                 className="img-fluid rounded-circle shadow-sm"
               />
            </div>

            <h1 className="display-4 fw-bold text-primary mb-3">
              Azureon SOP Manual
            </h1>
            
            <p className="lead text-secondary mb-5">
              Standard Operating Procedures & Guidelines
            </p>

            <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
              <button type="button" className="btn btn-primary btn-lg px-4 gap-3">
                Start Reading
              </button>
              <button type="button" className="btn btn-outline-secondary btn-lg px-4">
                Documentation
              </button>
            </div>
            
            <footer className="mt-5 text-muted small">
              <p>&copy; 2026 Azureon Inc. Internal Use Only.</p>
            </footer>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverPage;