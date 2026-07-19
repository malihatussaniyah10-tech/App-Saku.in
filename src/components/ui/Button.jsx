import React from 'react';

export function Button({ children, variant = 'primary', fullWidth = false, className = '', ...props }) {
  const variantClass = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
    danger: 'btn-danger',
    success: 'btn-primary',
    outline: 'btn-secondary',
    warning: 'btn-secondary',
  }[variant] || 'btn-primary';

  return (
    <button
      className={`btn ${variantClass} ${fullWidth ? 'btn-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
