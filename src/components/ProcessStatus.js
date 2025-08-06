import React from 'react';

/**
 * ProcessStatus component that displays the current step with a numbered checklist
 * @param {Object} props
 * @param {string} props.status - Current status ('Idle' | 'Loading HTML' | 'Extracting' | 'Fetching Flag' | 'Done' | 'Error')
 */
function ProcessStatus({ status }) {
  const steps = [
    { id: 'idle', label: 'Ready to start', status: 'idle' },
    { id: 'loading', label: 'Loading HTML from challenge page', status: 'loading' },
    { id: 'extracting', label: 'Extracting hidden URL from DOM', status: 'extracting' },
    { id: 'fetching', label: 'Fetching flag from discovered URL', status: 'fetching' },
    { id: 'done', label: 'Flag retrieved successfully', status: 'done' }
  ];

  const getStepStatus = (stepId) => {
    if (status === 'Error') return 'error';
    
    switch (stepId) {
      case 'idle':
        return status === 'Idle' ? 'active' : 'completed';
      case 'loading':
        return status === 'Loading HTML' ? 'active' : 
               ['Extracting', 'Fetching Flag', 'Done'].includes(status) ? 'completed' : 'pending';
      case 'extracting':
        return status === 'Extracting' ? 'active' : 
               ['Fetching Flag', 'Done'].includes(status) ? 'completed' : 'pending';
      case 'fetching':
        return status === 'Fetching Flag' ? 'active' : 
               status === 'Done' ? 'completed' : 'pending';
      case 'done':
        return status === 'Done' ? 'active' : 'pending';
      default:
        return 'pending';
    }
  };

  return (
    <div className="process-status">
      <h3>Process</h3>
      <div 
        className="status-announcer" 
        aria-live="polite" 
        aria-label="Current status"
        style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}
      >
        {status}
      </div>
      
      <ol className="step-list">
        {steps.map((step) => {
          const stepStatus = getStepStatus(step.id);
          return (
            <li 
              key={step.id} 
              className={`step-item step-${stepStatus}`}
              aria-current={stepStatus === 'active' ? 'step' : undefined}
            >
              <span className="step-number">{steps.indexOf(step) + 1}</span>
              <span className="step-label">{step.label}</span>
            </li>
          );
        })}
      </ol>
      
      {status === 'Error' && (
        <div className="error-step">
          <span className="step-number">!</span>
          <span className="step-label">Error occurred - check console for details</span>
        </div>
      )}
    </div>
  );
}

export default ProcessStatus; 