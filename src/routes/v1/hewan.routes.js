const express = require('express');
const router = express.Router();
const hewanController = require('../../controllers/hewan.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const allowRoles = require('../../middlewares/role.middleware');
const validate = require('../../middlewares/validate.middleware');
const hewanVal = require('../../validations/hewan.validation');

router.use(authMiddleware);
router.use(allowRoles('admin', 'staff'));

router.get('/', hewanController.getMany);
router.get('/:id', hewanController.getOne);
router.post('/', hewanVal.hewan, validate, hewanController.create);
router.put('/:id', hewanVal.hewan, validate, hewanController.update);
router.delete('/:id', allowRoles('admin'), hewanController.remove);

module.exports = router;