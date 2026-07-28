import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { dark, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Passer en mode jour' : 'Passer en mode nuit'}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        background: 'var(--bg3)',
        border: '1.5px solid var(--border)',
        borderRadius: 999,
        padding: '0.35rem 0.9rem',
        cursor: 'pointer',
        color: 'var(--text2)',
        fontSize: 13,
        fontWeight: 600,
        transition: 'var(--trans)',
      }}
    >
      {/* Track + thumb */}
      <span style={{
        position: 'relative',
        width: 36,
        height: 20,
        background: dark ? 'var(--accent)' : 'var(--border)',
        borderRadius: 999,
        transition: 'background 0.3s',
        display: 'inline-block',
        flexShrink: 0,
      }}>
        <span style={{
          position: 'absolute',
          top: 3,
          left: dark ? 19 : 3,
          width: 14,
          height: 14,
          background: 'white',
          borderRadius: '50%',
          transition: 'left 0.3s cubic-bezier(0.34,1.56,0.64,1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 9,
        }}>

        </span>
      </span>
      <span style={{ color: 'var(--text2)' }}>
        {dark ? 'Nuit' : 'Jour'}
      </span>
    </button>
  );
}