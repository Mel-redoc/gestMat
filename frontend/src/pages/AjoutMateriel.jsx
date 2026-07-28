import { useState } from 'react';
import api from '../api/axios';

// ── Couleurs unifiées des états ──────────────────────────────
const ETAT_STYLES = {
  Bon:     { color: '#15803d', bg: '#f0fdf4', border: '#bbf7d0', icon: 'ti-circle-check' },
  Mauvais: { color: '#b91c1c', bg: '#fef2f2', border: '#fecaca', icon: 'ti-circle-x'     },
  Abimé:   { color: '#92400e', bg: '#fffbeb', border: '#fde68a', icon: 'ti-alert-triangle'},
};

export default function AjoutMateriel() {
  const [form, setForm]       = useState({ n_materiel: '', design: '', etat: 'Bon', quantite: '' });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });
    try {
      const res = await api.post('/materiels', form);
      setMessage({ text: res.data.message, type: 'success' });
      setForm({ n_materiel: '', design: '', etat: 'Bon', quantite: '' });
    } catch (err) {
      setMessage({ text: err.response?.data?.message || "Erreur lors de l'insertion.", type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const etatActuel = ETAT_STYLES[form.etat];

  return (
    <div className="anim-fade">

      <div style={s.header}>
        <h1 style={s.title}>Ajout de matériel</h1>
        <p style={s.subtitle}>Enregistrez un nouveau matériel dans le système</p>
      </div>

      <div style={s.layout}>

        {/* Formulaire */}
        <div style={s.card}>
          <div style={s.cardHeader}>
            <div style={s.cardIcon}>
              <i className="ti ti-clipboard-plus" style={{ fontSize: 20, color: 'var(--accent)' }} aria-hidden="true" />
            </div>
            <span style={s.cardTitle}>Informations du matériel</span>
          </div>

          <form onSubmit={handleSubmit} style={s.form}>

            <div style={s.field}>
              <label style={s.label}>
                <i className="ti ti-barcode" style={{ fontSize: 14 }} aria-hidden="true" />
                Numéro matériel <span style={s.required}>*</span>
              </label>
              <input
                name="n_materiel"
                value={form.n_materiel}
                onChange={handleChange}
                placeholder="Ex: MAT-001"
                style={s.input}
                required
              />
            </div>

            <div style={s.field}>
              <label style={s.label}>
                <i className="ti ti-tag" style={{ fontSize: 14 }} aria-hidden="true" />
                Désignation <span style={s.required}>*</span>
              </label>
              <input
                name="design"
                value={form.design}
                onChange={handleChange}
                placeholder="Ex: Ordinateur portable Dell"
                style={s.input}
                required
              />
            </div>

            <div style={s.row}>

              {/* État avec preview couleur */}
              <div style={s.field}>
                <label style={s.label}>
                  <i className="ti ti-activity" style={{ fontSize: 14 }} aria-hidden="true" />
                  État <span style={s.required}>*</span>
                </label>
                <select
                  name="etat"
                  value={form.etat}
                  onChange={handleChange}
                  style={s.select}
                >
                  {Object.keys(ETAT_STYLES).map(e => (
                    <option key={e} value={e}>{e}</option>
                  ))}
                </select>
                {/* Badge preview de l'état sélectionné */}
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  marginTop: 6, padding: '3px 10px', borderRadius: 999,
                  fontSize: 12, fontWeight: 600, width: 'fit-content',
                  background: etatActuel.bg,
                  color:      etatActuel.color,
                  border:     `1px solid ${etatActuel.border}`,
                  transition: 'all 0.2s',
                }}>
                  <i className={`ti ${etatActuel.icon}`} style={{ fontSize: 12 }} aria-hidden="true" />
                  {form.etat}
                </span>
              </div>

              <div style={s.field}>
                <label style={s.label}>
                  <i className="ti ti-package" style={{ fontSize: 14 }} aria-hidden="true" />
                  Quantité <span style={s.required}>*</span>
                </label>
                <input
                  name="quantite"
                  type="number"
                  min="0"
                  value={form.quantite}
                  onChange={handleChange}
                  placeholder="0"
                  style={s.input}
                  required
                />
              </div>

            </div>

            {/* Message */}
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

            <div style={s.actions}>
              <button
                type="button"
                onClick={() => { setForm({ n_materiel: '', design: '', etat: 'Bon', quantite: '' }); setMessage({ text: '', type: '' }); }}
                style={s.btnSecondary}
              >
                <i className="ti ti-refresh" style={{ fontSize: 15 }} aria-hidden="true" />
                Réinitialiser
              </button>
              <button type="submit" style={s.btnPrimary} disabled={loading}>
                {loading ? (
                  <>
                    <i className="ti ti-loader-2" style={{ fontSize: 15, animation: 'spin 1s linear infinite' }} aria-hidden="true" />
                    Enregistrement...
                  </>
                ) : (
                  <>
                    <i className="ti ti-device-floppy" style={{ fontSize: 15 }} aria-hidden="true" />
                    Enregistrer
                  </>
                )}
              </button>
            </div>

          </form>
        </div>

        {/* Panneau info droite */}
        <div style={s.infoPanel}>

          <div style={s.infoCard}>
            <div style={s.infoTitle}>
              <i className="ti ti-info-circle" style={{ fontSize: 16, color: 'var(--accent)' }} aria-hidden="true" />
              Règles de saisie
            </div>
            <ul style={s.infoList}>
              <li>Le numéro matériel doit être unique</li>
              <li>Format suggéré : MAT-XXX</li>
              <li>La quantité doit être ≥ 0</li>
            </ul>
          </div>

          {/* Codes couleur des états — identiques partout */}
          <div style={{ ...s.infoCard, marginTop: '1rem' }}>
            <div style={s.infoTitle}>
              <i className="ti ti-palette" style={{ fontSize: 16, color: 'var(--accent)' }} aria-hidden="true" />
              Code couleur des états
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
              {Object.entries(ETAT_STYLES).map(([etat, st]) => (
                <div key={etat} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 5,
                    padding: '3px 12px', borderRadius: 999,
                    fontSize: 12, fontWeight: 600,
                    background: st.bg, color: st.color, border: `1px solid ${st.border}`,
                  }}>
                    <i className={`ti ${st.icon}`} style={{ fontSize: 12 }} aria-hidden="true" />
                    {etat}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

const s = {
  header:       { marginBottom: '1.5rem' },
  title:        { fontSize: 22, fontWeight: 700, color: 'var(--text)', transition: 'color 0.3s' },
  subtitle:     { fontSize: 14, color: 'var(--text2)', marginTop: 4, transition: 'color 0.3s' },
  layout:       { display: 'flex', gap: '1.5rem', alignItems: 'flex-start' },
  card:         { flex: 1, background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden', transition: 'var(--trans)' },
  cardHeader:   { display: 'flex', alignItems: 'center', gap: 10, padding: '1.2rem 1.5rem', borderBottom: '1px solid var(--border)', background: 'var(--bg3)', transition: 'var(--trans)' },
  cardIcon:     { width: 36, height: 36, background: 'var(--accent-bg)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  cardTitle:    { fontSize: 15, fontWeight: 600, color: 'var(--text)', transition: 'color 0.3s' },
  form:         { padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.2rem' },
  field:        { display: 'flex', flexDirection: 'column', gap: 6, flex: 1 },
  row:          { display: 'flex', gap: '1rem' },
  label:        { display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--text2)', transition: 'color 0.3s' },
  required:     { color: '#ef4444' },
  input:        { padding: '0.7rem 0.9rem', border: '1.5px solid var(--border)', borderRadius: 9, fontSize: 14, outline: 'none', background: 'var(--bg3)', color: 'var(--text)', transition: 'var(--trans)' },
  select:       { padding: '0.7rem 0.9rem', border: '1.5px solid var(--border)', borderRadius: 9, fontSize: 14, outline: 'none', background: 'var(--bg3)', color: 'var(--text)', transition: 'var(--trans)' },
  alert:        { display: 'flex', alignItems: 'center', gap: 10, padding: '0.85rem 1rem', borderRadius: 9, fontSize: 14, fontWeight: 500 },
  alertError:   { background: 'var(--danger-bg)',  color: 'var(--danger)',  border: '1px solid #fecaca' },
  alertSuccess: { background: 'var(--success-bg)', color: 'var(--success)', border: '1px solid #bbf7d0' },
  actions:      { display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', paddingTop: '0.5rem' },
  btnPrimary:   { background: 'var(--accent)', color: 'white', border: 'none', padding: '0.7rem 1.5rem', borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7, transition: 'background 0.2s' },
  btnSecondary: { background: 'var(--bg)', color: 'var(--text2)', border: '1.5px solid var(--border)', padding: '0.7rem 1.2rem', borderRadius: 9, fontSize: 14, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7, transition: 'var(--trans)' },
  infoPanel:    { width: 250, flexShrink: 0 },
  infoCard:     { background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '1.2rem', transition: 'var(--trans)' },
  infoTitle:    { display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600, color: 'var(--text)', marginBottom: 8, transition: 'color 0.3s' },
  infoList:     { paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--text2)', lineHeight: 1.6, transition: 'color 0.3s' },
};