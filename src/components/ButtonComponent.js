import React, { useState } from 'react';

function ButtonComponent({ label, showMessage, message, variant = 'primary' }) {
  const [clicked, setClicked] = useState(false);
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setClicked(true);
    setCount(prev => prev + 1);
  };

  return (
    <div data-testid="button-component">
      <button 
        onClick={handleClick}
        className={`btn btn-${variant}`}
        data-testid="test-button"
      >
        {label || 'Click Me'}
      </button>
      
      {clicked && (
        <p data-testid="clicked-message">
          Button was clicked {count} time{count !== 1 ? 's' : ''}!
        </p>
      )}
      
      {showMessage && message && (
        <p data-testid="props-message">{message}</p>
      )}
      
      {variant === 'danger' && (
        <span data-testid="danger-indicator">⚠️</span>
      )}
    </div>
  );
}

export default ButtonComponent;

