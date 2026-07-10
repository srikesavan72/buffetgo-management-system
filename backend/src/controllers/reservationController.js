const Reservation = require('../models/Reservation');
const { generateBill } = require('./billController');

// @desc    Create new reservation
// @route   POST /api/reservations
// @access  Private
const createReservation = async (req, res) => {
    const { date, time, guests } = req.body;

    const reservation = await Reservation.create({
        user: req.user._id,
        date,
        time,
        guests,
    });

    if (reservation) {
        res.status(201).json(reservation);
    } else {
        res.status(400).json({ message: 'Invalid reservation data' });
    }
};

// @desc    Get user reservations
// @route   GET /api/reservations/my
// @access  Private
const getMyReservations = async (req, res) => {
    const reservations = await Reservation.find({ user: req.user._id });
    res.json(reservations);
};

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private/Admin
const getAllReservations = async (req, res) => {
    const reservations = await Reservation.find({}).populate('user', 'id name email');
    res.json(reservations);
};

// @desc    Update reservation status
// @route   PUT /api/reservations/:id/status
// @access  Private/Admin
const updateReservationStatus = async (req, res) => {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
        reservation.status = req.body.status || reservation.status;
        reservation.tableNumber = req.body.tableNumber || reservation.tableNumber;

        const updatedReservation = await reservation.save();

        if (req.body.status === 'confirmed') {
            await generateBill(reservation._id);
        }

        res.json(updatedReservation);
    } else {
        res.status(404).json({ message: 'Reservation not found' });
    }
};

// @desc    Cancel reservation
// @route   PUT /api/reservations/:id/cancel
// @access  Private
const cancelReservation = async (req, res) => {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation && reservation.user.toString() === req.user._id.toString()) {
        reservation.status = 'cancelled';
        const updatedReservation = await reservation.save();
        res.json(updatedReservation);
    } else {
        res.status(404).json({ message: 'Reservation not found or not authorized' });
    }
};

module.exports = {
    createReservation,
    getMyReservations,
    getAllReservations,
    updateReservationStatus,
    cancelReservation,
};
