import { useEffect, useState } from 'react';

export default function Landing() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch('/api/products').then(r => r.json()).then(setProducts).catch(() => setProducts([]));
  }, []);
  return (
    <div>
      <section className="hero">
        <h1 className="hero-title">Discover great products</h1>
        <p className="hero-subtitle">A simple store demo built with React and Express.</p>
        <a href="#featured" className="btn btn-gradient btn-lg">Shop Now</a>
      </section>
      <section id="featured" className="featured container">
        <h2 style={{ margin: 0 }}>Featured Products</h2>
        <div className="featured-grid">
          {products.map(p => (
            <article key={p.id} className="tile">
              <img className="tile-media" src={p.image_url || `/fallback.svg`} alt={p.name} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/fallback.svg'; }} />
              <div className="tile-body">
                <h3 className="tile-title">{p.name}</h3>
                <div className="tile-desc">{p.description}</div>
                <div className="tile-footer">
                  <span className="price-tag"><span className="currency">$</span><span className="amount">{p.price?.toFixed?.(2) ?? p.price}</span></span>
                  <a href="#featured" className="btn btn-outline">View</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}


