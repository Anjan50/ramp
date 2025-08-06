import React, { useState, useEffect, useRef } from 'react';
import ProcessStatus from './components/ProcessStatus';
import TypewriterList from './components/TypewriterList';
import CursorFX from './components/CursorFX';
import { extractUrlFromHtml } from './lib/extractUrlFromHtml';

// Challenge page URL constant
const CHALLENGE_PAGE_URL = 'https://tns4lpgmziiypnxxzel5ss5nyu0nftol.lambda-url.us-east-1.on.aws/challenge';

/**
 * Main App component that orchestrates the CTF challenge flow
 * 
 * We respect prefers-reduced-motion to ensure accessibility for users with vestibular disorders
 * or motion sensitivity. When reduced motion is preferred, we disable the typewriter animation
 * and render the full flag immediately, while still maintaining the list structure for consistency.
 */
function App() {
  const [status, setStatus] = useState('Idle');
  const [flag, setFlag] = useState('');
  const [error, setError] = useState('');
  const [cursorEnabled, setCursorEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const abortControllerRef = useRef(null);

  // Check for reduced motion preference on mount
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    
    const handleChange = (e) => {
      setReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Auto-start the challenge on mount
  useEffect(() => {
    startChallenge();
  }, []);

  const startChallenge = async () => {
    // Clear previous state
    setStatus('Idle');
    setFlag('');
    setError('');
    
    // Abort any existing requests
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    // Create new abort controller
    abortControllerRef.current = new AbortController();
    
    try {
      // Step 1: Load HTML from challenge page
      setStatus('Loading HTML');
      const response = await fetch(CHALLENGE_PAGE_URL, {
        signal: abortControllerRef.current.signal
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const html = await response.text();
      
      // Step 2: Extract hidden URL from HTML
      setStatus('Extracting');
      const hiddenUrl = extractUrlFromHtml(html);
      
      if (!hiddenUrl || !hiddenUrl.startsWith('http')) {
        throw new Error('No valid URL found in the HTML. The pattern may have changed.');
      }
      
      // Step 3: Fetch flag from discovered URL
      setStatus('Fetching Flag');
      const flagResponse = await fetch(hiddenUrl, {
        signal: abortControllerRef.current.signal
      });
      
      if (!flagResponse.ok) {
        throw new Error(`Failed to fetch flag: ${flagResponse.status}`);
      }
      
      const flagText = await flagResponse.text();
      setFlag(flagText.trim());
      setStatus('Done');
      
    } catch (err) {
      if (err.name === 'AbortError') {
        // Request was aborted, don't show error
        return;
      }
      
      console.error('Challenge error:', err);
      setError(err.message || 'An unexpected error occurred');
      setStatus('Error');
    }
  };

  const toggleCursor = () => {
    setCursorEnabled(!cursorEnabled);
  };

  const renderOutput = () => {
    if (status === 'Error') {
      return (
        <div className="error-output">
          <p className="error-message">{error}</p>
          <button 
            className="retry-button"
            onClick={startChallenge}
            aria-label="Retry the challenge"
          >
            Retry
          </button>
        </div>
      );
    }
    
    if (status === 'Done' && flag) {
      return (
        <TypewriterList 
          flag={flag} 
          reducedMotion={reducedMotion}
        />
      );
    }
    
    return (
      <div className="loading-output">
        <p>Loading...</p>
      </div>
    );
  };

  return (
    <div className={`app ${cursorEnabled ? 'custom-cursor-enabled' : ''}`}>
      <CursorFX enabled={cursorEnabled} />
      
      <header className="app-header">
        <h1>Ramp CTF Challenge</h1>
        <div className="header-controls">
          <span className="status-display" aria-live="polite">
            Status: {status}
          </span>
          <button 
            className="cursor-toggle"
            onClick={toggleCursor}
            aria-pressed={cursorEnabled}
          >
            Cursor FX: {cursorEnabled ? 'On' : 'Off'}
          </button>
        </div>
        <p className="help-hint">
          Click "Retry" to restart the challenge if needed
        </p>
      </header>

      <main className="app-main">
        <div className="process-panel">
          <ProcessStatus status={status} />
        </div>
        
        <div className="output-panel">
          <h3>Output</h3>
          {renderOutput()}
        </div>
      </main>
    </div>
  );
}

export default App; 