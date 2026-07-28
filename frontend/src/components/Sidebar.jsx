import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { to: '/ajout', icon: 'ti-circle-plus',   label: 'Ajout matériel' },
  { to: '/liste', icon: 'ti-layout-list',    label: 'Liste'          },
  { to: '/bilan', icon: 'ti-chart-donut',    label: 'Bilan'          },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };
  const initiale = user?.email?.[0]?.toUpperCase() || 'A';

  return (
    <aside style={s.sidebar} className="anim-slide">

      {/* Logo */}
      <div style={s.logo}>
        <div style={s.logoIcon}>
          <i className="ti ti-tool" style={{ fontSize: 20, color: 'white' }} aria-hidden="true" />
        </div>
        <div>
          <div style={s.logoText}>GestMat</div>
          <div style={s.logoSub}>v1.0</div>
        </div>
      </div>

      <div style={s.divider} />

      {/* Nav */}
      <p style={s.navSection}>Menu principal</p>
      {navItems.map((item, i) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={`delay-${i + 1}`}
          style={({ isActive }) => ({
            ...s.navItem,
            ...(isActive ? s.navActive : {}),
            animationDelay: `${i * 0.06}s`,
          })}
        >
          <span style={s.navIconWrap}>
            <i className={`ti ${item.icon}`} style={{ fontSize: 18 }} aria-hidden="true" />
          </span>
          {item.label}
          {/* Indicateur actif */}
          <span style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', opacity: 0, transition: 'opacity 0.2s' }} className="active-dot" />
        </NavLink>
      ))}

      <div style={{ marginTop: 'auto' }} />

      {/* Theme toggle */}
      <div style={{ padding: '0.5rem 0', display: 'flex', justifyContent: 'center' }}>
        <ThemeToggle />
      </div>

      <div style={s.divider} />

      {/* User */}
      <div style={s.userBlock}>
        <div style={s.avatar}>{initiale}</div>
        <div style={s.userInfo}>
          <div style={s.userName}>Administrateur</div>
          <div style={s.userEmail}>{user?.email}</div>
        </div>
        <button onClick={handleLogout} style={s.logoutBtn} title="Déconnexion" aria-label="Déconnexion">
          <i className="ti ti-logout" style={{ fontSize: 16 }} aria-hidden="true" />
        </button>
      </div>

    </aside>
  );
}

const s = {
  sidebar:     { position: 'fixed', left: 0, top: 0, height: '100vh', width: 230, background: 'var(--bg2)', borderRight: '1px solid var(--border)', padding: '1.2rem 0.9rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', zIndex: 100, transition: 'var(--trans)' },
  logo:        { display: 'flex', alignItems: 'center', gap: 10, padding: '0.4rem 0.7rem', marginBottom: '0.5rem' },
  logoIcon:    { width: 38, height: 38, background: 'var(--accent)', borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background 0.3s' },
  logoText:    { fontSize: 16, fontWeight: 800, color: 'var(--text)', lineHeight: 1.2, transition: 'color 0.3s' },
  logoSub:     { fontSize: 10, color: 'var(--text3)', letterSpacing: '0.05em', transition: 'color 0.3s' },
  divider:     { height: 1, background: 'var(--border)', margin: '0.6rem 0', transition: 'background 0.3s' },
  navSection:  { fontSize: 10, color: 'var(--text3)', padding: '0.4rem 0.7rem 0.2rem', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 700, transition: 'color 0.3s' },
  navItem:     { display: 'flex', alignItems: 'center', gap: 10, padding: '0.6rem 0.7rem', borderRadius: 9, color: 'var(--text2)', fontSize: 14, cursor: 'pointer', transition: 'all 0.2s', textDecoration: 'none', fontWeight: 500 },
  navActive:   { background: 'var(--accent-bg)', color: 'var(--accent)', fontWeight: 600 },
  navIconWrap: { width: 28, height: 28, borderRadius: 7, background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background 0.2s' },
  userBlock:   { padding: '0.7rem', borderRadius: 10, background: 'var(--bg3)', display: 'flex', alignItems: 'center', gap: 9, transition: 'background 0.3s' },
  avatar:      { width: 34, height: 34, borderRadius: '50%', background: 'var(--accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, flexShrink: 0 },
  userInfo:    { flex: 1, minWidth: 0 },
  userName:    { fontSize: 13, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', transition: 'color 0.3s' },
  userEmail:   { fontSize: 11, color: 'var(--text3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', transition: 'color 0.3s' },
  logoutBtn:   { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', padding: 4, display: 'flex', borderRadius: 6, transition: 'color 0.2s' },
};