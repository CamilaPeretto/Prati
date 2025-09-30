import React from 'react';
import Button from './Button';

export default function ProductCard({ product, onAdd, adding = false }) {
  return (
    <article className="card" role="listitem" aria-labelledby={`title-${product.id}`} tabIndex={0}>
      <div className="card-media">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          
        />
        <span className={`tag ${product.tag ? 'tag--accent' : ''}`} aria-hidden>{product.tag}</span>
      </div>

      <div className="card-body">
        <h3 id={`title-${product.id}`} className="card-title">{product.title}</h3>

        <div className="card-meta" aria-hidden>
          <div className="price">R$ {Number(product.price).toFixed(2)}</div>
          <div className="rating" aria-label={`Avaliação ${product.rating} de 5`}>★ {product.rating}</div>
        </div>

        <div className="card-actions">
          <Button
            variant="solid"
            onClick={() => onAdd(product)}
            disabled={adding}
            aria-label={`Adicionar ${product.title} ao carrinho`}
          >
            {adding ? 'Adicionando...' : 'Adicionar'}
          </Button>

          
        </div>
      </div>
    </article>
  );
}
