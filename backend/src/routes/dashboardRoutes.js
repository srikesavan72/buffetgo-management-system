const express = require('express');
const router = express.Router();
const { getDashboardStats, getAnalyticsData } = require('../controllers/dashboardController');
const { protect, admin } = require('../middleware/auth');

router.route('/stats').get(protect, admin, getDashboardStats);
router.route('/analytics').get(protect, admin, getAnalyticsData);

module.exports = router;
