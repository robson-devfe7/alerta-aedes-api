const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const microareaController = require('../controllers/microareaController');

router.use(authMiddleware);

router.post('/', microareaController.create);
router.get('/', microareaController.findAll);
router.get('/:id', microareaController.findById);
router.put('/:id', microareaController.update);
router.delete('/:id', microareaController.remove);

module.exports = router;