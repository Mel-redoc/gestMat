import { useState, useEffect } from 'react';

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const addToast = (text, type = 'success') => {
    const id = Date.now();
    setToasts(t => [...t, { id, text, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  };

  return { toasts, addToast };
}

export default function ToastContainer({ toasts }) {
  return (
    <div style={{
      position: 'fixed', bottom: '1.5rem', right: '1.5rem',
      display: 'flex', flexDirection: 'column', gap: 10, zIndex: 9999,
    }}>
      {toasts.map(toast => (
        <div key={toast.id} className="anim-scale" style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '0.85rem 1.2rem',
          borderRadius: 12,
          fontSize: 14, fontWeight: 500,
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          minWidth: 260, maxWidth: 360,
          ...(toast.type === 'success'
            ? { background: 'var(--success-bg)', color: 'var(--success)', border: '1px solid #bbf7d0' }
            : { background: 'var(--danger-bg)',  color: 'var(--danger)',  border: '1px solid #fecaca' }
          ),
        }}>
          <i className={`ti ${toast.type === 'success' ? 'ti-circle-check' : 'ti-circle-x'}`} style={{ fontSize: 20, flexShrink: 0 }} aria-hidden="true" />
          {toast.text}
        </div>
      ))}
    </div>
  );
}