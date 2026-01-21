import React from 'react';

const SpamChecker = () => {
  return (
    <div className="container-fluid p-4">
      
      {/* Page Header */}
      <h2 className="fw-bold text-primary mb-4">
        6. Setting the Phone numbers &gt; Adding Numbers to Spam Checker
      </h2>
      <p className="lead text-secondary mb-5">
        Ensure your numbers are clean and reputable by following these validation guides.
      </p>

      <div className="row justify-content-center">
        <div className="col-12 col-xl-8">
          
          <div className="card shadow-sm">
            <div className="card-header bg-white fw-bold py-3">
              Validation & Compliance Guides
            </div>
            
            <div className="list-group list-group-flush">
              
              {/* GUIDE 1 */}
              <a 
                href="https://docs.google.com/document/d/14Eih-CP6AKyjTEGNBXoYEL9wQE4bIaedmlsv1Rl8TNo/edit?pli=1&tab=t.7ffc82mkkl4y" 
                target="_blank" 
                rel="noopener noreferrer"
                className="list-group-item list-group-item-action p-4 d-flex align-items-center justify-content-between"
              >
                <div>
                  <h5 className="mb-1 text-primary fw-bold">
                    <i className="bi bi-file-earmark-text me-2"></i>
                    Guide 1: SOP Document
                  </h5>
                  <p className="mb-0 text-muted small">Standard Operating Procedure for spam checking.</p>
                </div>
                <span className="badge bg-light text-dark border">Open Doc &rarr;</span>
              </a>

              {/* GUIDE 2 */}
              <a 
                href="https://www.skool.com/azureon-internal-3169/classroom/1d1ce571?md=ae90cc85e76d4071ab3d671b771d034b" 
                target="_blank" 
                rel="noopener noreferrer"
                className="list-group-item list-group-item-action p-4 d-flex align-items-center justify-content-between"
              >
                <div>
                  <h5 className="mb-1 text-primary fw-bold">
                    <i className="bi bi-collection-play me-2"></i>
                    Guide 2: Skool Walkthrough (Part A)
                  </h5>
                  <p className="mb-0 text-muted small">Internal classroom training video.</p>
                </div>
                <span className="badge bg-light text-dark border">Watch Video &rarr;</span>
              </a>

              {/* GUIDE 3 */}
              <a 
                href="https://www.skool.com/azureon-internal-3169/classroom/1d1ce571?md=2433d737911b45028998d7f5b2829abd" 
                target="_blank" 
                rel="noopener noreferrer"
                className="list-group-item list-group-item-action p-4 d-flex align-items-center justify-content-between"
              >
                <div>
                  <h5 className="mb-1 text-primary fw-bold">
                    <i className="bi bi-collection-play me-2"></i>
                    Guide 3: Skool Walkthrough (Part B)
                  </h5>
                  <p className="mb-0 text-muted small">Advanced verification steps.</p>
                </div>
                <span className="badge bg-light text-dark border">Watch Video &rarr;</span>
              </a>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SpamChecker;