const express      = require('express');
const router       = express.Router();
const authMiddleware = require('../middlewares/auth.middleware');
const {
  getAll,
  create,
  update,
  remove,
  getBilan
} = require('../controllers/materiel.controller');

// Toutes ces routes nécessitent un token JWT
router.use(authMiddleware);

// GET    /api/materiels/bilan  → bilan (AVANT /:id !)
router.get('/bilan', getBilan);

// GET    /api/materiels        → liste
router.get('/',      getAll);

// POST   /api/materiels        → créer
router.post('/',     create);

// PUT    /api/materiels/:id    → modifier
router.put('/:id',   update);

// DELETE /api/materiels/:id    → supprimer
router.delete('/:id', remove);

module.exports = router;