import React, { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import Skeleton from './components/Skeleton';
import { PRODUCTS as MOCK } from './data/products';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('mini-loja-theme') || 'light');
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [addingIds, setAddingIds] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('mini-loja-theme', theme);
  }, [theme]);

  // Simula carregamento de produtos com delay
  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      setProducts(MOCK); // Carrega diretamente do products.js
      setLoading(false);
    }, 700); // tempo para skeleton aparecer

    return () => clearTimeout(timeout);
  }, []);

  function toggleTheme() {
    setTheme(t => (t === 'light' ? 'dark' : 'light'));
  }

  function addToCart(product) {
    setAddingIds(prev => [...prev, product.id]);
    setTimeout(() => {
      setCart(prev => [...prev, product]);
      setAddingIds(prev => prev.filter(id => id !== product.id));
    }, 800);
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(p => p.title.toLowerCase().includes(q));
  }, [products, query]);

  return (
    <div className="app-root">
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        cartCount={cart.length}
        query={query}
        setQuery={setQuery}
      />

      <section className="banner" aria-hidden="true">
        <div className="banner-inner">
          <h2>Bem-vindo à Mini Loja</h2>
          <p>Descubra produtos incríveis de beleza, cuidados com a pele, unhas e cabelos.</p>
        </div>
      </section>

      <main className="container" role="main">
        <h3 className="section-title">Nossos Produtos</h3>

        {loading ? (
          <div className="grid">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} height="420px" />)}
          </div>
        ) : (
          <div className="grid" role="list">
            {filtered.length === 0 ? (
              <p role="status" className="msg-empty">Nenhum produto encontrado.</p>
            ) : filtered.map(prod => (
              <ProductCard
                key={prod.id}
                product={prod}
                onAdd={addToCart}
                adding={addingIds.includes(prod.id)}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>&copy; 2025 Mini Loja 🩷 Camila Peretto</p>
      </footer>
    </div>
  );
}
