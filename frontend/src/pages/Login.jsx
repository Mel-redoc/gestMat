import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import ThemeToggle from '../components/ThemeToggle';

export default function Login() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [message,  setMessage]  = useState({ text: '', type: '' });
  const [loading,  setLoading]  = useState(false);

  const { login } = useAuth();
  const navigate  = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token, res.data.user);
      setMessage({ text: 'Connexion réussie !', type: 'success' });
      setTimeout(() => navigate('/liste'), 800);
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || 'Email ou mot de passe incorrect.',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>

      {/* Toggle jour/nuit */}
      <div style={s.toggleFixed}>
        <ThemeToggle />
      </div>

      {/* Panneau gauche — branding uniquement */}
      <div style={s.left}>
        <div style={s.leftContent}>

          {/* Logo animé */}
          <div style={s.logoWrap}>
            <div style={s.logoIcon}>
              <i className="ti ti-tool" style={{ fontSize: 44, color: 'white' }} aria-hidden="true" />
            </div>
          </div>

          {/* Nom du projet avec animation */}
          <h1 style={s.brand}>GestMat</h1>
          <div style={s.brandUnderline} />
          <p style={s.brandSub}>Gestion de parc matériel</p>

        </div>
      </div>

      {/* Panneau droit — formulaire */}
      <div style={s.right}>
        <div style={s.card} className="anim-scale">

          <div style={s.cardHeader}>
            <div style={s.cardIcon}>
              <i className="ti ti-login" style={{ fontSize: 22, color: 'var(--accent)' }} aria-hidden="true" />
            </div>
            <div>
              <h2 style={s.title}>Connexion</h2>
              <p style={s.subtitle}>Entrez vos identifiants pour continuer</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={s.form}>

            <div style={s.field}>
              <label style={s.label}>
                <i className="ti ti-mail" style={{ fontSize: 14 }} aria-hidden="true" />
                Adresse email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@local.com"
                style={s.input}
                required
              />
            </div>

            <div style={s.field}>
              <label style={s.label}>
                <i className="ti ti-lock" style={{ fontSize: 14 }} aria-hidden="true" />
                Mot de passe
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                style={s.input}
                required
              />
            </div>

            {message.text && (
              <div style={{
                ...s.alert,
                ...(message.type === 'error' ? s.alertError : s.alertSuccess)
              }} className="anim-fade">
                <i className={`ti ${message.type === 'error' ? 'ti-alert-circle' : 'ti-circle-check'}`}
                  style={{ fontSize: 18, flexShrink: 0 }} aria-hidden="true" />
                {message.text}
              </div>
            )}

            <button type="submit" style={s.btn} disabled={loading}>
              {loading ? (
                <>
                  <i className="ti ti-loader-2" style={{ fontSize: 16, animation: 'spin 1s linear infinite' }} aria-hidden="true" />
                  Connexion...
                </>
              ) : (
                <>
                  <i className="ti ti-login" style={{ fontSize: 16 }} aria-hidden="true" />
                  Se connecter
                </>
              )}
            </button>

          </form>

          <div style={s.hint}>
            <i className="ti ti-info-circle" style={{ fontSize: 13 }} aria-hidden="true" />
            admin@local.com &nbsp;|&nbsp; admin123
          </div>

        </div>
      </div>

    </div>
  );
}

const s = {
  page:        { display: 'flex', minHeight: '100vh', background: 'var(--bg)', transition: 'var(--trans)' },
  toggleFixed: { position: 'fixed', top: '1rem', right: '1rem', zIndex: 999 },

  left:        { flex: 1, background: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem' },
  leftContent: { color: 'white', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' },

  logoWrap:    { marginBottom: '2rem', animation: 'fadeIn 0.8s ease both' },
  logoIcon:    {
    width: 96, height: 96,
    background: 'rgba(255,255,255,0.15)',
    borderRadius: 28,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: '2px solid rgba(255,255,255,0.25)',
    animation: 'scaleIn 0.6s cubic-bezier(0.34,1.56,0.64,1) both',
  },

  brand:       {
    fontSize: 52, fontWeight: 900,
    letterSpacing: '-2px',
    color: 'white',
    animation: 'fadeIn 0.9s ease 0.2s both',
    textShadow: '0 2px 20px rgba(0,0,0,0.15)',
  },
  brandUnderline: {
    width: 60, height: 4,
    background: 'rgba(255,255,255,0.5)',
    borderRadius: 999,
    margin: '0.8rem auto',
    animation: 'fadeIn 1s ease 0.4s both',
  },
  brandSub:    {
    fontSize: 16, opacity: 0.75,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    fontWeight: 500,
    animation: 'fadeIn 1s ease 0.5s both',
  },

  right:       { width: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 2rem', background: 'var(--bg)', transition: 'var(--trans)' },
  card:        { width: '100%', maxWidth: 420, background: 'var(--bg2)', borderRadius: 18, padding: '2.5rem', border: '1px solid var(--border)', transition: 'var(--trans)' },

  cardHeader:  { display: 'flex', alignItems: 'center', gap: 14, marginBottom: '2rem' },
  cardIcon:    { width: 48, height: 48, background: 'var(--accent-bg)', borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  title:       { fontSize: 20, fontWeight: 700, color: 'var(--text)', transition: 'color 0.3s' },
  subtitle:    { fontSize: 13, color: 'var(--text2)', marginTop: 2, transition: 'color 0.3s' },

  form:        { display: 'flex', flexDirection: 'column', gap: '1.2rem' },
  field:       { display: 'flex', flexDirection: 'column', gap: 6 },
  label:       { display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text2)', transition: 'color 0.3s' },
  input:       { width: '100%', padding: '0.75rem 1rem', border: '1.5px solid var(--border)', borderRadius: 10, fontSize: 14, outline: 'none', background: 'var(--bg3)', color: 'var(--text)', transition: 'var(--trans)', boxSizing: 'border-box' },

  alert:       { display: 'flex', alignItems: 'center', gap: 10, padding: '0.85rem 1rem', borderRadius: 10, fontSize: 14, fontWeight: 500 },
  alertError:  { background: 'var(--danger-bg)',  color: 'var(--danger)',  border: '1px solid #fecaca' },
  alertSuccess:{ background: 'var(--success-bg)', color: 'var(--success)', border: '1px solid #bbf7d0' },

  btn:         { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: 'var(--accent)', color: 'white', border: 'none', padding: '0.85rem', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', transition: 'background 0.2s', marginTop: '0.3rem' },
  hint:        { display: 'flex', alignItems: 'center', gap: 6, marginTop: '1.5rem', fontSize: 12, color: 'var(--text3)', justifyContent: 'center' },
};