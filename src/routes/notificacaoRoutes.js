const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const notificacaoController = require('../controllers/notificacaoController');

router.use(authMiddleware);

router.post('/', notificacaoController.create);
router.get('/', notificacaoController.findAll);
router.get('/:id', notificacaoController.findById);
router.put('/:id', notificacaoController.update);
router.delete('/:id', notificacaoController.remove);

module.exports = router;