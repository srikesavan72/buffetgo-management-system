const express = require('express');
const router = express.Router();
const {
    getInventory,
    createInventoryItem,
    updateInventoryItem,
    deleteInventoryItem,
    getLowStockItems,
    getInventoryReport,
} = require('../controllers/inventoryController');
const { protect, admin } = require('../middleware/auth');

router.route('/')
    .get(protect, admin, getInventory)
    .post(protect, admin, createInventoryItem);

router.get('/low-stock', protect, admin, getLowStockItems);
router.get('/report', protect, admin, getInventoryReport);

router.route('/:id')
    .put(protect, admin, updateInventoryItem)
    .delete(protect, admin, deleteInventoryItem);

module.exports = router;
