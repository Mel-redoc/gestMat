import { useState, useEffect } from 'react';
import api from '../api/axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';

// ── Couleurs unifiées des états (identiques à AjoutMateriel) ──
const ETAT_STYLES = {
  Bon:     { color: '#15803d', bg: '#f0fdf4', border: '#bbf7d0', icon: 'ti-circle-check',    bar: '#16a34a' },
  Mauvais: { color: '#b91c1c', bg: '#fef2f2', border: '#fecaca', icon: 'ti-circle-x',         bar: '#dc2626' },
  Abimé:   { color: '#92400e', bg: '#fffbeb', border: '#fde68a', icon: 'ti-alert-triangle',   bar: '#d97706' },
};

const ETAT_ORDER = ['Bon', 'Mauvais', 'Abimé'];

export default function Bilan() {
  const [bilan,     setBilan]     = useState(null);
  const [graphType, setGraphType] = useState('bar');
  const [error,     setError]     = useState('');

  useEffect(() => { fetchBilan(); }, []);

  const fetchBilan = async () => {
    try {
      const res = await api.get('/materiels/bilan');
      setBilan(res.data);
    } catch {
      setError('Erreur lors du chargement du bilan.');
    }
  };

  // Formate et trie les données dans l'ordre Bon / Mauvais / Abimé
  const chartData = ETAT_ORDER.map(etat => {
    const found = bilan?.parEtat?.find(p => p.etat === etat);
    return {
      name:     etat,
      Quantité: found?._sum?.quantite || 0,
      Nombre:   found?._count?.id     || 0,
    };
  });

  // Tooltip custom avec les bonnes couleurs
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    const st = ETAT_STYLES[label] || ETAT_STYLES.Bon;
    return (
      <div style={{
        background: 'var(--bg2)', border: `1px solid ${st.border}`,
        borderRadius: 10, padding: '0.75rem 1rem', fontSize: 13,
      }}>
        <div style={{ fontWeight: 700, color: st.color, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
          <i className={`ti ${st.icon}`} style={{ fontSize: 14 }} aria-hidden="true" />
          {label}
        </div>
        {payload.map(p => (
          <div key={p.name} style={{ color: 'var(--text2)' }}>
            {p.name} : <strong style={{ color: 'var(--text)' }}>{p.value}</strong>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="anim-fade">

      <div style={s.header}>
        <div>
          <h1 style={s.title}>Bilan du parc matériel</h1>
          <p style={s.subtitle}>Vue d'ensemble et analyse par état</p>
        </div>
        <button onClick={fetchBilan} style={s.btnRefresh}>
          <i className="ti ti-refresh" style={{ fontSize: 15 }} aria-hidden="true" />
          Actualiser
        </button>
      </div>

      {error && (
        <div style={s.alertError} className="anim-fade">
          <i className="ti ti-alert-circle" style={{ fontSize: 18 }} aria-hidden="true" />
          {error}
        </div>
      )}

      {bilan && (
        <>
          {/* Stat cards */}
          <div style={s.statsGrid}>

            {/* Total */}
            <div style={{ ...s.statCard, borderTop: '3px solid var(--accent)' }} className="anim-fade delay-1">
              <div style={{ ...s.statIcon, background: 'var(--accent-bg)', color: 'var(--accent)' }}>
                <i className="ti ti-package" style={{ fontSize: 20 }} aria-hidden="true" />
              </div>
              <div style={s.statValue}>{bilan.totalQuantite}</div>
              <div style={s.statLabel}>Quantité totale</div>
            </div>

            <div style={{ ...s.statCard, borderTop: '3px solid #7c3aed' }} className="anim-fade delay-2">
              <div style={{ ...s.statIcon, background: '#f5f3ff', color: '#7c3aed' }}>
                <i className="ti ti-stack-2" style={{ fontSize: 20 }} aria-hidden="true" />
              </div>
              <div style={s.statValue}>{bilan.totalMateriels}</div>
              <div style={s.statLabel}>Types de matériels</div>
            </div>

            {/* Une card par état avec les couleurs unifiées */}
            {chartData.map((item, i) => {
              const st = ETAT_STYLES[item.name];
              return (
                <div
                  key={item.name}
                  style={{ ...s.statCard, borderTop: `3px solid ${st.bar}` }}
                  className={`anim-fade delay-${i + 3}`}
                >
                  <div style={{ ...s.statIcon, background: st.bg, color: st.color }}>
                    <i className={`ti ${st.icon}`} style={{ fontSize: 20 }} aria-hidden="true" />
                  </div>
                  <div style={{ ...s.statValue, color: st.color }}>{item.Nombre}</div>
                  <div style={s.statLabel}>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      padding: '2px 8px', borderRadius: 999, fontSize: 11, fontWeight: 600,
                      background: st.bg, color: st.color, border: `1px solid ${st.border}`,
                    }}>
                      {item.name}
                    </span>
                    <span style={{ display: 'block', marginTop: 3, color: 'var(--text3)', fontSize: 12 }}>
                      {item.Quantité} unités
                    </span>
                  </div>
                </div>
              );
            })}

          </div>

          {/* Graphique */}
          <div style={s.graphCard}>
            <div style={s.graphHeader}>
              <span style={s.graphTitle}>
                <i className="ti ti-chart-bar" style={{ fontSize: 16, color: 'var(--accent)' }} aria-hidden="true" />
                Visualisation par état
              </span>
              <div style={s.toggle}>
                <button
                  onClick={() => setGraphType('bar')}
                  style={{ ...s.toggleBtn, ...(graphType === 'bar' ? s.toggleActive : {}) }}
                >
                  <i className="ti ti-chart-bar" style={{ fontSize: 14 }} aria-hidden="true" />
                  Histogramme
                </button>
                <button
                  onClick={() => setGraphType('pie')}
                  style={{ ...s.toggleBtn, ...(graphType === 'pie' ? s.toggleActive : {}) }}
                >
                  <i className="ti ti-chart-donut" style={{ fontSize: 14 }} aria-hidden="true" />
                  Camembert
                </button>
              </div>
            </div>

            <div style={{ padding: '1.5rem' }}>
              {graphType === 'bar' ? (
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 13, fill: 'var(--text2)' }}
                      axisLine={false} tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 13, fill: 'var(--text2)' }}
                      axisLine={false} tickLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="Quantité" radius={[7, 7, 0, 0]} maxBarSize={72}>
                      {chartData.map((item) => (
                        <Cell key={item.name} fill={ETAT_STYLES[item.name]?.bar || '#888'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <ResponsiveContainer width="100%" height={320}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="Quantité"
                      nameKey="name"
                      cx="50%" cy="50%"
                      outerRadius={115} innerRadius={55}
                      paddingAngle={3}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {chartData.map((item) => (
                        <Cell key={item.name} fill={ETAT_STYLES[item.name]?.bar || '#888'} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      iconType="circle"
                      formatter={(value) => (
                        <span style={{ color: 'var(--text2)', fontSize: 13 }}>{value}</span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const s = {
  header:     { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title:      { fontSize: 22, fontWeight: 700, color: 'var(--text)', transition: 'color 0.3s' },
  subtitle:   { fontSize: 14, color: 'var(--text2)', marginTop: 4, transition: 'color 0.3s' },
  btnRefresh: { background: 'var(--bg2)', color: 'var(--text2)', border: '1.5px solid var(--border)', padding: '0.6rem 1rem', borderRadius: 9, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, transition: 'var(--trans)' },
  alertError: { display: 'flex', alignItems: 'center', gap: 10, background: 'var(--danger-bg)', color: 'var(--danger)', border: '1px solid #fecaca', padding: '0.85rem 1rem', borderRadius: 9, marginBottom: '1rem', fontSize: 14 },

  statsGrid:  { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))', gap: 12, marginBottom: '1.5rem' },
  statCard:   { background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 13, padding: '1.2rem', textAlign: 'center', transition: 'var(--trans)' },
  statIcon:   { width: 44, height: 44, borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.7rem', transition: 'background 0.3s' },
  statValue:  { fontSize: 28, fontWeight: 800, color: 'var(--text)', marginBottom: 4, transition: 'color 0.3s' },
  statLabel:  { fontSize: 12, color: 'var(--text2)', lineHeight: 1.5, transition: 'color 0.3s' },

  graphCard:   { background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden', transition: 'var(--trans)' },
  graphHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', background: 'var(--bg3)', transition: 'var(--trans)' },
  graphTitle:  { display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 600, color: 'var(--text)', transition: 'color 0.3s' },
  toggle:      { display: 'flex', gap: 6 },
  toggleBtn:   { display: 'flex', alignItems: 'center', gap: 6, padding: '0.4rem 0.9rem', borderRadius: 8, border: '1.5px solid var(--border)', background: 'var(--bg2)', fontSize: 13, fontWeight: 500, cursor: 'pointer', color: 'var(--text2)', transition: 'var(--trans)' },
  toggleActive:{ background: 'var(--accent)', color: 'white', borderColor: 'var(--accent)' },
};