import { useState, useEffect } from 'react';
import api from '../api/axios';
import ToastContainer, { useToast } from '../components/Toast';

const ETATS = ['Bon', 'Mauvais', 'Abimé'];

const pillStyle = (etat) => ({
  display: 'inline-flex', alignItems: 'center', gap: 5,
  padding: '3px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600,
  ...(etat === 'Bon'
    ? { background: 'var(--success-bg)', color: 'var(--success)', border: '1px solid #bbf7d0' }
    : etat === 'Mauvais'
    ? { background: 'var(--danger-bg)',  color: 'var(--danger)',  border: '1px solid #fecaca' }
    : { background: 'var(--warning-bg)', color: 'var(--warning)', border: '1px solid #fde68a' }
  ),
});

export default function ListeMateriel() {
  const [materiels, setMateriels] = useState([]);
  const [filtered,  setFiltered]  = useState([]);
  const [search,    setSearch]    = useState('');
  const [editItem,  setEditItem]  = useState(null);
  const [loading,   setLoading]   = useState(false);

  // ── Toasts ──────────────────────────────────────────────────
  const { toasts, addToast } = useToast();

  useEffect(() => { fetchMateriels(); }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(materiels.filter(m =>
      m.n_materiel.toLowerCase().includes(q) ||
      m.design.toLowerCase().includes(q)     ||
      m.etat.toLowerCase().includes(q)
    ));
  }, [search, materiels]);

  const fetchMateriels = async () => {
    try {
      const res = await api.get('/materiels');
      setMateriels(res.data);
    } catch {
      addToast('Erreur lors du chargement des matériels.', 'error');
    }
  };

  // ── Supprimer ──────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Confirmer la suppression ?')) return;
    try {
      const res = await api.delete(`/materiels/${id}`);
      addToast(res.data.message, 'success');
      fetchMateriels();
    } catch (err) {
      addToast(err.response?.data?.message || 'Erreur lors de la suppression.', 'error');
    }
  };

  // ── Modifier ───────────────────────────────────────────────
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.put(`/materiels/${editItem.id}`, editItem);
      addToast(res.data.message, 'success');
      setEditItem(null);
      fetchMateriels();
    } catch (err) {
      addToast(err.response?.data?.message || 'Erreur lors de la modification.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="anim-fade">

      {/* Header */}
      <div style={s.header}>
        <div>
          <h1 style={s.title}>Liste des matériels</h1>
          <p style={s.subtitle}>{materiels.length} matériel(s) enregistré(s)</p>
        </div>
      </div>

      {/* Table card */}
      <div style={s.tableCard}>

        {/* Toolbar recherche */}
        <div style={s.toolbar}>
          <div style={s.searchBox}>
            <i className="ti ti-search" style={{ fontSize: 16, color: 'var(--text3)' }} aria-hidden="true" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Rechercher par nom, désignation, état..."
              style={s.searchInput}
            />
            {search && (
              <button onClick={() => setSearch('')} style={s.clearBtn} aria-label="Effacer">
                <i className="ti ti-x" style={{ fontSize: 14 }} aria-hidden="true" />
              </button>
            )}
          </div>
          <span style={s.count}>
            <i className="ti ti-filter" style={{ fontSize: 14 }} aria-hidden="true" />
            {filtered.length} résultat(s)
          </span>
        </div>

        {/* Tableau */}
        <div style={{ overflowX: 'auto' }}>
          <table style={s.table}>
            <thead>
              <tr style={s.thead}>
                <th style={s.th}>
                  <i className="ti ti-hash" style={{ fontSize: 13 }} aria-hidden="true" /> N° Matériel
                </th>
                <th style={s.th}>
                  <i className="ti ti-tag" style={{ fontSize: 13 }} aria-hidden="true" /> Désignation
                </th>
                <th style={s.th}>
                  <i className="ti ti-activity" style={{ fontSize: 13 }} aria-hidden="true" /> État
                </th>
                <th style={s.th}>
                  <i className="ti ti-package" style={{ fontSize: 13 }} aria-hidden="true" /> Quantité
                </th>
                <th style={s.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="5" style={s.empty}>
                    <i className="ti ti-inbox" style={{ fontSize: 36, color: 'var(--text3)', display: 'block', marginBottom: 10 }} aria-hidden="true" />
                    {search ? 'Aucun résultat pour cette recherche' : 'Aucun matériel enregistré'}
                  </td>
                </tr>
              ) : (
                filtered.map((m, i) => (
                  <tr
                    key={m.id}
                    style={s.tr}
                    className={`anim-fade delay-${Math.min(i + 1, 4)}`}
                  >
                    <td style={s.td}>
                      <span style={s.numMat}>
                        <i className="ti ti-barcode" style={{ fontSize: 14 }} aria-hidden="true" />
                        {m.n_materiel}
                      </span>
                    </td>
                    <td style={s.td}>{m.design}</td>
                    <td style={s.td}>
                      <span style={pillStyle(m.etat)}>
                        <i className={`ti ${
                          m.etat === 'Bon'     ? 'ti-circle-check' :
                          m.etat === 'Mauvais' ? 'ti-circle-x'     : 'ti-alert-triangle'
                        }`} style={{ fontSize: 11 }} aria-hidden="true" />
                        {m.etat}
                      </span>
                    </td>
                    <td style={s.td}>
                      <span style={s.qty}>{m.quantite}</span>
                    </td>
                    <td style={s.td}>
                      <button
                        onClick={() => { setEditItem({ ...m }); }}
                        style={s.btnEdit}
                      >
                        <i className="ti ti-edit" style={{ fontSize: 14 }} aria-hidden="true" />
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDelete(m.id)}
                        style={s.btnDelete}
                      >
                        <i className="ti ti-trash" style={{ fontSize: 14 }} aria-hidden="true" />
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal édition */}
      {editItem && (
        <div style={s.overlay}>
          <div style={s.modal} className="anim-scale">

            <div style={s.modalHeader}>
              <div style={s.modalTitleWrap}>
                <div style={s.modalIcon}>
                  <i className="ti ti-edit" style={{ fontSize: 18, color: 'var(--accent)' }} aria-hidden="true" />
                </div>
                <div>
                  <div style={s.modalTitle}>Modifier le matériel</div>
                  <div style={s.modalSub}>{editItem.n_materiel}</div>
                </div>
              </div>
              <button onClick={() => setEditItem(null)} style={s.modalClose} aria-label="Fermer">
                <i className="ti ti-x" style={{ fontSize: 18 }} aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleUpdate} style={s.modalForm}>

              <div style={s.field}>
                <label style={s.label}>N° Matériel</label>
                <input
                  value={editItem.n_materiel}
                  onChange={e => setEditItem({ ...editItem, n_materiel: e.target.value })}
                  style={s.input}
                  required
                />
              </div>

              <div style={s.field}>
                <label style={s.label}>Désignation</label>
                <input
                  value={editItem.design}
                  onChange={e => setEditItem({ ...editItem, design: e.target.value })}
                  style={s.input}
                  required
                />
              </div>

              <div style={s.row}>
                <div style={s.field}>
                  <label style={s.label}>État</label>
                  <select
                    value={editItem.etat}
                    onChange={e => setEditItem({ ...editItem, etat: e.target.value })}
                    style={s.select}
                  >
                    {ETATS.map(e => <option key={e} value={e}>{e}</option>)}
                  </select>
                </div>
                <div style={s.field}>
                  <label style={s.label}>Quantité</label>
                  <input
                    type="number"
                    min="0"
                    value={editItem.quantite}
                    onChange={e => setEditItem({ ...editItem, quantite: e.target.value })}
                    style={s.input}
                    required
                  />
                </div>
              </div>

              <div style={s.modalActions}>
                <button type="button" onClick={() => setEditItem(null)} style={s.btnSecondary}>
                  <i className="ti ti-x" style={{ fontSize: 15 }} aria-hidden="true" />
                  Annuler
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
        </div>
      )}

      {/* Toasts notifications */}
      <ToastContainer toasts={toasts} />

    </div>
  );
}

const s = {
  header:        { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title:         { fontSize: 22, fontWeight: 700, color: 'var(--text)', transition: 'color 0.3s' },
  subtitle:      { fontSize: 14, color: 'var(--text2)', marginTop: 4, transition: 'color 0.3s' },

  tableCard:     { background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden', transition: 'var(--trans)' },
  toolbar:       { display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', transition: 'border 0.3s' },
  searchBox:     { display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg3)', border: '1.5px solid var(--border)', borderRadius: 9, padding: '0.5rem 0.9rem', flex: 1, transition: 'var(--trans)' },
  searchInput:   { border: 'none', outline: 'none', background: 'transparent', fontSize: 14, color: 'var(--text)', width: '100%', transition: 'color 0.3s' },
  clearBtn:      { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', display: 'flex', padding: 2 },
  count:         { display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--text3)', flexShrink: 0, transition: 'color 0.3s' },

  table:         { width: '100%', borderCollapse: 'collapse' },
  thead:         { background: 'var(--bg3)', transition: 'background 0.3s' },
  th:            { padding: '0.85rem 1.5rem', textAlign: 'left', fontSize: 12, fontWeight: 600, color: 'var(--text2)', letterSpacing: '0.03em', borderBottom: '1px solid var(--border)', transition: 'color 0.3s' },
  tr:            { borderBottom: '1px solid var(--border)', transition: 'background 0.15s' },
  td:            { padding: '0.9rem 1.5rem', fontSize: 14, color: 'var(--text)', transition: 'color 0.3s' },
  empty:         { padding: '3rem', textAlign: 'center', color: 'var(--text3)', fontSize: 14, transition: 'color 0.3s' },
  numMat:        { display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, color: 'var(--text)' },
  qty:           { fontWeight: 700, color: 'var(--text)' },

  btnEdit:       { background: 'var(--accent-bg)', color: 'var(--accent)', border: '1px solid #bfdbfe', padding: '0.35rem 0.8rem', borderRadius: 7, cursor: 'pointer', fontSize: 13, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 5, marginRight: 6, transition: 'opacity 0.2s' },
  btnDelete:     { background: 'var(--danger-bg)', color: 'var(--danger)', border: '1px solid #fecaca', padding: '0.35rem 0.8rem', borderRadius: 7, cursor: 'pointer', fontSize: 13, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 5, transition: 'opacity 0.2s' },

  overlay:       { position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(3px)' },
  modal:         { background: 'var(--bg2)', borderRadius: 18, width: '100%', maxWidth: 490, boxShadow: '0 25px 60px rgba(0,0,0,0.25)', overflow: 'hidden', transition: 'background 0.3s' },
  modalHeader:   { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem 1.5rem', borderBottom: '1px solid var(--border)', background: 'var(--bg3)', transition: 'var(--trans)' },
  modalTitleWrap:{ display: 'flex', alignItems: 'center', gap: 12 },
  modalIcon:     { width: 40, height: 40, background: 'var(--accent-bg)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  modalTitle:    { fontSize: 16, fontWeight: 700, color: 'var(--text)', transition: 'color 0.3s' },
  modalSub:      { fontSize: 12, color: 'var(--text3)', marginTop: 1, transition: 'color 0.3s' },
  modalClose:    { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', display: 'flex', padding: 6, borderRadius: 8, transition: 'color 0.2s' },
  modalForm:     { padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' },

  field:         { display: 'flex', flexDirection: 'column', gap: 5, flex: 1 },
  row:           { display: 'flex', gap: '1rem' },
  label:         { fontSize: 13, fontWeight: 600, color: 'var(--text2)', transition: 'color 0.3s' },
  input:         { padding: '0.7rem 0.9rem', border: '1.5px solid var(--border)', borderRadius: 9, fontSize: 14, outline: 'none', background: 'var(--bg3)', color: 'var(--text)', transition: 'var(--trans)' },
  select:        { padding: '0.7rem 0.9rem', border: '1.5px solid var(--border)', borderRadius: 9, fontSize: 14, outline: 'none', background: 'var(--bg3)', color: 'var(--text)', transition: 'var(--trans)' },

  modalActions:  { display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', paddingTop: '0.5rem' },
  btnPrimary:    { background: 'var(--accent)', color: 'white', border: 'none', padding: '0.7rem 1.5rem', borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7, transition: 'background 0.2s' },
  btnSecondary:  { background: 'var(--bg)', color: 'var(--text2)', border: '1.5px solid var(--border)', padding: '0.7rem 1.2rem', borderRadius: 9, fontSize: 14, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7, transition: 'var(--trans)' },
};