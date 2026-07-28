import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>🛠️ Gestion Matériel</div>

      <div style={styles.links}>
        <Link to="/ajout"  style={styles.link}>➕ Ajout</Link>
        <Link to="/liste"  style={styles.link}>📋 Liste</Link>
        <Link to="/bilan"  style={styles.link}>📊 Bilan</Link>
      </div>

      <div style={styles.user}>
        <span style={styles.email}>👤 {user?.email}</span>
        <button onClick={handleLogout} style={styles.btn}>
          Déconnexion
        </button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2563eb',
    padding: '0.8rem 2rem',
    color: 'white',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  brand: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
  },
  links: {
    display: 'flex',
    gap: '1.5rem',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: '500',
    padding: '0.4rem 0.8rem',
    borderRadius: '6px',
    transition: 'background 0.2s',
  },
  user: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  email: {
    fontSize: '0.9rem',
    opacity: 0.9,
  },
  btn: {
    backgroundColor: 'white',
    color: '#2563eb',
    border: 'none',
    padding: '0.4rem 0.9rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
  },
};