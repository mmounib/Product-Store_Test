import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function getAuth() {
  const raw = localStorage.getItem('auth');
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

export default function Dashboard() {
  const navigate = useNavigate();
  const auth = useMemo(getAuth, []);
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', description: '', image_url: '' });
  const token = auth?.token;

  useEffect(() => {
    if (!auth) {
      navigate('/login');
      return;
    }
    fetch('/api/products').then(r => r.json()).then(setItems).catch(() => setItems([]));
  }, [auth, navigate]);

  async function createProduct(e) {
    e.preventDefault();
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ...form, price: Number(form.price) })
    });
    const data = await res.json();
    if (res.ok) {
      setItems([data, ...items]);
      setForm({ name: '', price: '', description: '', image_url: '' });
    } else {
      alert(data.error || 'Failed to create');
    }
  }

  async function updateProduct(id, patch) {
    const res = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(patch)
    });
    const data = await res.json();
    if (res.ok) setItems(items.map(i => i.id === id ? data : i));
  }

  async function deleteProduct(id) {
    const res = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) setItems(items.filter(i => i.id !== id));
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h2 className="dashboard-title">Dashboard</h2>
        <p className="dashboard-subtitle">Welcome {auth?.user?.name}</p>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-body">
          <form onSubmit={createProduct} className="product-form">
            <div className="field" style={{ gridColumn: 'span 3' }}>
              <label>Name</label>
              <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="field" style={{ gridColumn: 'span 2' }}>
              <label>Price</label>
              <input className="input" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} type="number" step="0.01" required />
            </div>
            <div className="field" style={{ gridColumn: 'span 4' }}>
              <label>Description</label>
              <input className="input" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="field" style={{ gridColumn: 'span 2' }}>
              <label>Image URL</label>
              <input className="input" value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} />
            </div>
            <div className="field" style={{ gridColumn: 'span 1', alignSelf: 'end' }}>
              <button type="submit" className="btn btn-primary">Add</button>
            </div>
          </form>
        </div>
      </div>

      <div className="products-grid">
        {items.map(p => (
          <article key={p.id} className="card product-card">
            <img className="product-media" src={p.image_url || `/fallback.svg`} alt={p.name} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/fallback.svg'; }} />
            <span className="price-badge">${(Number(p.price) || 0).toFixed(2)}</span>
            <div className="card-body">
              <div className="product-fields">
                <input className="input" value={p.name} onChange={e => updateProduct(p.id, { name: e.target.value })} />
                <div className="row">
                  <input className="input" value={p.image_url || ''} onChange={e => updateProduct(p.id, { image_url: e.target.value })} placeholder="Image URL" />
                  <input className="input" value={p.price} type="number" step="0.01" onChange={e => updateProduct(p.id, { price: Number(e.target.value) })} />
                </div>
                <textarea className="textarea" value={p.description || ''} onChange={e => updateProduct(p.id, { description: e.target.value })} rows={3} />
              </div>
              <div className="card-footer">
                <span></span>
                <button className="btn btn-ghost" onClick={() => deleteProduct(p.id)}>Delete</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}


