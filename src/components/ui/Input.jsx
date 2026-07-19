import React from 'react';

export function Input({ label, id, error, className = '', containerStyle = {}, ...props }) {
  return (
    <div className={`input-group ${className}`} style={containerStyle}>
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`input-field ${error ? 'input-field--error' : ''}`}
        style={error ? { borderColor: 'var(--color-expense)' } : {}}
        {...props}
      />
      {error && (
        <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--color-expense)', fontWeight: 'var(--fw-medium)' }}>
          {error}
        </span>
      )}
    </div>
  );
}
