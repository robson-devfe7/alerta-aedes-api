const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const categoriaController = require('../controllers/categoriaController');

router.use(authMiddleware);

router.post('/', categoriaController.create);
router.get('/', categoriaController.findAll);
router.get('/:id', categoriaController.findById);
router.put('/:id', categoriaController.update);
router.delete('/:id', categoriaController.remove);

module.exports = router;