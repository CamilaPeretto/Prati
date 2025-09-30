import React from 'react';

export default function Skeleton({ height = '300px', ariaLabel = 'Carregando' }) {
  return (
    <div className="skeleton" role="status" aria-label={ariaLabel} style={{ height }} />
  );
}
