import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      localStorage.setItem('auth', JSON.stringify(data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-wrap">
      <div className="card auth-card shadow-lg">
        <div className="card-body">
          <div className="brand">
            <div className="brand-logo" />
            <div className="brand-name">Products Store</div>
          </div>
          <h2 style={{ marginTop: 0, marginBottom: 6 }}>Sign in</h2>
          <p className="muted" style={{ marginTop: 0, marginBottom: 16 }}>Welcome back! Please enter your details.</p>
          {error && <div style={{ color: 'crimson', marginBottom: 8 }}>{error}</div>}
          <form onSubmit={handleSubmit} className="product-fields" style={{ marginTop: 8 }}>
            <label className="field">
              <span>Email</span>
              <input className="input" value={email} onChange={e => setEmail(e.target.value)} type="email" required />
            </label>
            <label className="field">
              <span>Password</span>
              <input className="input" value={password} onChange={e => setPassword(e.target.value)} type="password" required />
            </label>
            <button type="submit" className="btn btn-gradient btn-lg">Continue</button>
          </form>
          <p className="muted" style={{ marginTop: 14 }}>
            Don’t have an account? <a className="muted-link" href="#" onClick={(e) => { e.preventDefault(); alert('Registration is enabled via API: use the Landing or implement a Register page.'); }}>Register</a>
          </p>
        </div>
      </div>
    </div>
  );
}


