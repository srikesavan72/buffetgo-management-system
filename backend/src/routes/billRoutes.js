const express = require('express');
const router = express.Router();
const { getMyBills, getBillById, downloadInvoice } = require('../controllers/billController');
const { protect } = require('../middleware/auth');

router.route('/my').get(protect, getMyBills);
router.route('/:id').get(protect, getBillById);
router.route('/:id/pdf').get(protect, downloadInvoice);

module.exports = router;
