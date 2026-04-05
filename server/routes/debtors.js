const express = require('express');
const router = express.Router();
const debtorController = require('../controllers/debtorController');

router.get('/', debtorController.getAllDebtors);
router.get('/:id', debtorController.getDebtorById);
router.post('/', debtorController.createDebtor);
router.put('/:id', debtorController.updateDebtor);
router.delete('/:id', debtorController.deleteDebtor);

module.exports = router;
