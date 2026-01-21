import React from 'react';

const HotProspector = () => {
  return (
    <div className="container-fluid p-4">
      
      {/* Page Header */}
      <h2 className="fw-bold text-primary mb-4">4. HOT Prospector / Power Dialer</h2>
      <p className="lead text-secondary mb-5">
        Watch the videos and visit the links below to configure the client's phone setup.
      </p>

      <div className="row justify-content-center">
        <div className="col-12 col-xl-10">
          
          <div className="card shadow-sm">
            <div className="card-header bg-white fw-bold py-3">
              Part #1: Phone Number Setup & Lead Sync
            </div>
            
            <div className="card-body p-4">
              
              {/* VIDEO SECTION */}
              <div className="ratio ratio-16x9 mb-4 rounded overflow-hidden border">
                <iframe 
                  src="https://www.loom.com/embed/534341a45c5748a2ab893fd260a2794b" 
                  title="HOT Prospector Setup Video" 
                  allowFullScreen
                ></iframe>
              </div>

              {/* NOTES SECTION */}
              <div className="alert alert-info border-info d-flex align-items-start" role="alert">
                <i className="bi bi-info-circle-fill me-3 mt-1 fs-5"></i>
                <div>
                  <h6 className="alert-heading fw-bold">Configuration Context</h6>
                  <p className="mb-0">
                    This is the part where you are setting up the phone number for the client's business and also synchronizing the leads.
                  </p>
                </div>
              </div>

              <hr className="my-4" />

              {/* ACTION LINKS */}
              <h6 className="fw-bold mb-3">Official Documentation</h6>
              <div className="d-grid gap-2 d-sm-block">
                <a 
                  href="https://docs.google.com/document/d/14Eih-CP6AKyjTEGNBXoYEL9wQE4bIaedmlsv1Rl8TNo/edit?pli=1&tab=t.a69bs4topll" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline-primary btn-lg px-4"
                >
                  <i className="bi bi-file-earmark-text me-2"></i>
                  Open Step-by-Step SOP Guide
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HotProspector;