const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const visitaController = require('../controllers/visitaController');

router.use(authMiddleware);

router.post('/', visitaController.create);
router.get('/', visitaController.findAll);
router.get('/:id', visitaController.findById);
router.put('/:id', visitaController.update);
router.delete('/:id', visitaController.remove);

module.exports = router;