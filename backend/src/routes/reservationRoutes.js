const express = require('express');
const router = express.Router();
const {
    createReservation,
    getMyReservations,
    getAllReservations,
    updateReservationStatus,
    cancelReservation,
} = require('../controllers/reservationController');
const { protect, admin } = require('../middleware/auth');

router.route('/').post(protect, createReservation).get(protect, admin, getAllReservations);
router.route('/my').get(protect, getMyReservations);
router.route('/:id/status').put(protect, admin, updateReservationStatus);
router.route('/:id/cancel').put(protect, cancelReservation);

module.exports = router;
