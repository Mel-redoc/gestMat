const prisma = require('../prismaClient');

// États valides
const ETATS_VALIDES = ['Bon', 'Mauvais', 'Abimé'];

// ─── LISTER TOUS LES MATÉRIELS ────────────────────────────────
const getAll = async (req, res) => {
  try {
    const materiels = await prisma.materiel.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(materiels);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération.' });
  }
};

// ─── CRÉER UN MATÉRIEL ────────────────────────────────────────
const create = async (req, res) => {
  const { n_materiel, design, etat, quantite } = req.body;

  try {
    // Validation des champs
    if (!n_materiel || !design || !etat || quantite === undefined) {
      return res.status(400).json({ message: 'Tous les champs sont requis.' });
    }

    if (!ETATS_VALIDES.includes(etat)) {
      return res.status(400).json({ message: 'État invalide. Valeurs : Bon, Mauvais, Abimé' });
    }

    if (quantite < 0) {
      return res.status(400).json({ message: 'La quantité doit être positive.' });
    }

    const materiel = await prisma.materiel.create({
      data: { n_materiel, design, etat, quantite: parseInt(quantite) }
    });

    res.status(201).json({
      message: 'Insertion réussie !',
      materiel
    });

  } catch (error) {
    // Erreur numéro matériel déjà existant
    if (error.code === 'P2002') {
      return res.status(409).json({ message: 'Ce numéro de matériel existe déjà.' });
    }
    res.status(500).json({ message: 'Erreur lors de la création.' });
  }
};

// ─── MODIFIER UN MATÉRIEL ─────────────────────────────────────
const update = async (req, res) => {
  const { id } = req.params;
  const { n_materiel, design, etat, quantite } = req.body;

  try {
    if (!ETATS_VALIDES.includes(etat)) {
      return res.status(400).json({ message: 'État invalide. Valeurs : Bon, Mauvais, Abimé' });
    }

    const materiel = await prisma.materiel.update({
      where: { id: parseInt(id) },
      data: { n_materiel, design, etat, quantite: parseInt(quantite) }
    });

    res.status(200).json({
      message: 'Modification réussie !',
      materiel
    });

  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Matériel introuvable.' });
    }
    if (error.code === 'P2002') {
      return res.status(409).json({ message: 'Ce numéro de matériel existe déjà.' });
    }
    res.status(500).json({ message: 'Erreur lors de la modification.' });
  }
};

// ─── SUPPRIMER UN MATÉRIEL ────────────────────────────────────
const remove = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.materiel.delete({
      where: { id: parseInt(id) }
    });

    res.status(200).json({ message: 'Suppression réussie !' });

  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Matériel introuvable.' });
    }
    res.status(500).json({ message: 'Erreur lors de la suppression.' });
  }
};

// ─── BILAN ────────────────────────────────────────────────────
const getBilan = async (req, res) => {
  try {
    // Quantité totale
    const total = await prisma.materiel.aggregate({
      _sum: { quantite: true },
      _count: { id: true }
    });

    // Nombre par état
    const parEtat = await prisma.materiel.groupBy({
      by: ['etat'],
      _sum: { quantite: true },
      _count: { id: true }
    });

    res.status(200).json({
      totalQuantite:  total._sum.quantite || 0,
      totalMateriels: total._count.id     || 0,
      parEtat
    });

  } catch (error) {
    res.status(500).json({ message: 'Erreur lors du bilan.' });
  }
};

module.exports = { getAll, create, update, remove, getBilan };