import React from 'react';

const A2PRegistration = () => {
  return (
    <div className="container-fluid p-4">
      
      {/* Page Header */}
      <h2 className="fw-bold text-primary mb-3">5. A2P Registration (Azureon Method)</h2>
      
      <div className="row justify-content-center">
        <div className="col-12 col-xl-10">
          
          {/* CRITICAL WARNING - Placed at the top for maximum visibility */}
          <div className="alert alert-danger shadow-sm border-danger" role="alert">
            <h4 className="alert-heading fw-bold">
              ⚠️ CRITICAL WARNING
            </h4>
            <p className="lead mb-0">
              Failing to Approve the Brand Registration <strong>3 times</strong> will 
              <span className="text-decoration-underline fw-bold mx-1">PERMANENTLY DISABLE</span> 
              the A2P Registration for this sub-account.
            </p>
            <hr />
            <p className="mb-0 fw-bold">
              If the registration is permanently disabled, you MUST recreate the sub-account 
              and complete A2P <em>before</em> doing the rest of the SOP!
            </p>
          </div>

          {/* Context: When to use this guide */}
          <div className="card shadow-sm mb-4 border-warning">
            <div className="card-header bg-warning-subtle fw-bold text-dark">
              📋 When to follow this specific process?
            </div>
            <div className="card-body">
              <p className="card-text">Only use this guide if:</p>
              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  ❌ The Client <strong>did not submit</strong> their Business’ EIN/BRN Number.
                </li>
                <li className="list-group-item">
                  ❌ The A2P Registration using the client's own information <strong>has failed</strong>.
                </li>
              </ul>
            </div>
          </div>

          {/* Video Section */}
          <div className="card shadow-sm mb-4">
             <div className="card-header bg-white fw-bold">
              Step-by-Step Walkthrough
            </div>
            <div className="card-body p-0">
              <div className="ratio ratio-16x9">
                <iframe 
                  src="https://www.loom.com/embed/2a24fefebba249e3bdf400d8752c9e88" 
                  title="A2P Registration Using Azureon Info" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>

          {/* Fallback Protocol */}
          <div className="alert alert-info d-flex" role="alert">
            <div className="me-3 fs-2">ℹ️</div>
            <div>
              <h5 className="alert-heading fw-bold">The Protocol</h5>
              <p>
                If the first attempt using the client's business information failed, 
                switch immediately to using <strong>Azureon’s Business Information</strong> 
                as shown in the video above.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default A2PRegistration;