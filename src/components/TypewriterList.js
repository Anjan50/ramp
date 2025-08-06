import React, { useState, useEffect } from 'react';

/**
 * TypewriterList component that reveals characters one by one with a typewriter effect
 * @param {Object} props
 * @param {string} props.flag - The flag string to display
 * @param {boolean} props.reducedMotion - Whether to respect reduced motion preferences
 */
function TypewriterList({ flag, reducedMotion }) {
  const [visibleLength, setVisibleLength] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    // Reset state when flag changes
    setVisibleLength(0);
    setHasAnimated(false);
  }, [flag]);

  useEffect(() => {
    // Skip animation if reduced motion is preferred or if already animated
    if (reducedMotion || hasAnimated || !flag) {
      setVisibleLength(flag ? flag.length : 0);
      setHasAnimated(true);
      return;
    }

    // Start typewriter effect
    let currentLength = 0;
    const interval = setInterval(() => {
      currentLength++;
      setVisibleLength(currentLength);
      
      if (currentLength >= flag.length) {
        setHasAnimated(true);
        clearInterval(interval);
      }
    }, 500);

    // Cleanup on unmount
    return () => {
      clearInterval(interval);
    };
  }, [flag, reducedMotion, hasAnimated]);

  if (!flag) {
    return null;
  }

  const visibleCharacters = flag.slice(0, visibleLength);

  return (
    <ul className="typewriter-list" aria-label="Flag characters">
      {visibleCharacters.split('').map((char, index) => (
        <li key={index} className="typewriter-character">
          {char}
        </li>
      ))}
    </ul>
  );
}

export default TypewriterList; 