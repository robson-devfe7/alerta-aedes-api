const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const denunciaController = require('../controllers/denunciaController');

router.use(authMiddleware);

router.post('/', denunciaController.create);
router.get('/', denunciaController.findAll);
router.get('/:id', denunciaController.findById);
router.put('/:id', denunciaController.update);
router.delete('/:id', denunciaController.remove);

module.exports = router;