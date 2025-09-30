import React from 'react';

export default function Button({ children, variant = 'solid', disabled = false, ...props }) {
  const cls = `btn ${variant === 'solid' ? 'btn-solid' : variant === 'outline' ? 'btn-outline' : 'btn-ghost'} ${disabled ? 'btn-disabled' : ''}`;
  return (
    <button
      className={cls}
      disabled={disabled}
      aria-disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
