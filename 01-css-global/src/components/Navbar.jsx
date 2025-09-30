import React from 'react';

export default function Navbar({ theme, toggleTheme, cartCount = 0}) {
  return (
    <header className="navbar" role="banner">
      <div className="navbar-left">
        <div className="logo" aria-hidden>Mini Loja</div>
      </div>

    

      <div className="navbar-right" aria-hidden={false}>
        <button
          className="btn btn-ghost"
          onClick={toggleTheme}
          aria-pressed={theme === 'dark'}
          aria-label="Alternar tema claro e escuro"
          title="Alternar tema"
        >
          {theme === 'dark' ? '🌙' : '☀️'}
        </button>

        <button className="btn btn-ghost cart-btn" aria-label={`Carrinho com ${cartCount} itens`}>
          🛒
          <span className="badge" aria-hidden>{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
