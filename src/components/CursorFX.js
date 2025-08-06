import React, { useEffect, useRef, useState } from 'react';

/**
 * CursorFX component that renders a custom cursor following the mouse
 * @param {Object} props
 * @param {boolean} props.enabled - Whether the cursor effect is enabled
 */
function CursorFX({ enabled }) {
  const cursorRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [targetPosition, setTargetPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const animationRef = useRef(null);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const handleMouseMove = (e) => {
      setTargetPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => {
      setIsHovering(true);
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
    };

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove);
    
    // Track hover state on interactive elements
    const interactiveElements = document.querySelectorAll('button, a, [role="button"]');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    // Animation loop with lerp smoothing
    const animate = () => {
      if (cursorRef.current) {
        const lerp = 0.15; // Smoothing factor
        const newX = position.x + (targetPosition.x - position.x) * lerp;
        const newY = position.y + (targetPosition.y - position.y) * lerp;
        
        setPosition({ x: newX, y: newY });
        
        cursorRef.current.style.transform = `translate(${newX}px, ${newY}px) scale(${isHovering ? 1.5 : 1})`;
        cursorRef.current.style.opacity = isHovering ? 0.7 : 1;
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [enabled, isHovering, position, targetPosition]);

  if (!enabled) {
    return null;
  }

  return (
    <div 
      ref={cursorRef}
      className="custom-cursor"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '12px',
        height: '12px',
        backgroundColor: '#000',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9999,
        transition: 'opacity 0.2s ease, transform 0.2s ease'
      }}
    />
  );
}

export default CursorFX; 