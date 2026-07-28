// Chargement des variables d'environnement
require('dotenv').config();

const express = require('express');
const cors    = require('cors');

// Import des routes
const authRoutes      = require('./routes/auth.routes');
const materielRoutes  = require('./routes/materiel.routes');

const app  = express();
const PORT = process.env.PORT || 5000;

// ─── Middlewares globaux ───────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173' })); // URL du frontend Vite
app.use(express.json());                             // Parse le JSON

// ─── Routes ───────────────────────────────────────────────────
app.use('/api/auth',      authRoutes);
app.use('/api/materiels', materielRoutes);

// Route de test
app.get('/', (req, res) => {
  res.json({ message: '🚀 Serveur Sujet 9 opérationnel !' });
});

// ─── Gestion des erreurs globales ─────────────────────────────
app.use((err, req, res, next) => {
  console.error('Erreur serveur :', err.message);
  res.status(500).json({ message: 'Erreur interne du serveur' });
});

// ─── Démarrage du serveur ──────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});