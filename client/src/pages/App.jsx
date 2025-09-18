import { Outlet, Link, useNavigate } from 'react-router-dom';

function getAuth() {
  const raw = localStorage.getItem('auth');
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

export default function App() {
  const navigate = useNavigate();
  const auth = getAuth();
  function logout() {
    localStorage.removeItem('auth');
    navigate('/');
  }
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', borderBottom: '1px solid #eee' }}>
        <Link to="/" style={{ fontWeight: 700, fontSize: 20, textDecoration: 'none', color: '#111' }}>Products Store</Link>
        <nav style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Link to="/" className="btn btn-outline">Home</Link>
          {auth ? (
            <>
              <Link to="/dashboard" className="btn btn-secondary">Dashboard</Link>
              <button onClick={logout} className="btn btn-primary">Logout</button>
            </>
          ) : (
            <Link to="/login" className="btn btn-gradient">Login</Link>
          )}
        </nav>
      </header>
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <footer style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid #eee' }}>
        <div>Contact: contact@example.com · Social: @store</div>
      </footer>
    </div>
  );
}


