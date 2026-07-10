const express = require('express');
const router = express.Router();
const { getTables, getTableById, createTable, updateTable, deleteTable } = require('../controllers/tableController');
const { protect, admin } = require('../middleware/auth');

router.get('/', getTables);
router.get('/:id', getTableById);
router.post('/', protect, admin, createTable);
router.put('/:id', protect, admin, updateTable);
router.delete('/:id', protect, admin, deleteTable);

module.exports = router;
