const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const prisma = require('../prismaClient');

// ─── LOGIN ────────────────────────────────────────────────────
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Vérifie que les champs sont remplis
    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis.' });
    }

    // Cherche l'utilisateur en base
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    // Vérifie le mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    // Génère le token JWT (expire dans 24h)
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(200).json({
      message: 'Connexion réussie !',
      token,
      user: { id: user.id, email: user.email }
    });

  } catch (error) {
    console.error('Erreur login :', error);
    res.status(500).json({ message: 'Erreur interne du serveur.' });
  }
};

module.exports = { login };