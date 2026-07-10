const Bill = require('../models/Bill');
const Reservation = require('../models/Reservation');
const { generateInvoicePDF } = require('../utils/pdfGenerator');

const BUFFET_PRICE = 500; // Fixed price per guest
const GST_RATE = 0.18;

// @desc    Generate a bill for a reservation
// @access  Internal
const generateBill = async (reservationId) => {
    try {
        const reservation = await Reservation.findById(reservationId).populate('user');
        if (!reservation) return null;

        // Check if bill already exists
        const existingBill = await Bill.findOne({ reservation: reservationId });
        if (existingBill) return existingBill;

        const subTotal = reservation.guests * BUFFET_PRICE;
        const tax = subTotal * GST_RATE;
        const grandTotal = subTotal + tax;

        const bill = await Bill.create({
            user: reservation.user._id,
            reservation: reservationId,
            subTotal,
            tax,
            grandTotal,
            totalAmount: grandTotal, // for backwards compatibility
            paymentStatus: 'unpaid'
        });

        return bill;
    } catch (error) {
        console.error('Error generating bill:', error);
        return null;
    }
};

// @desc    Get user's bills
// @route   GET /api/bills/my
// @access  Private
const getMyBills = async (req, res) => {
    try {
        const bills = await Bill.find({ user: req.user._id }).populate('reservation');
        res.json(bills);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get bill by ID
// @route   GET /api/bills/:id
// @access  Private
const getBillById = async (req, res) => {
    try {
        const bill = await Bill.findById(req.params.id)
            .populate('user', 'name email')
            .populate('reservation');

        if (bill) {
            // Ensure owner or admin
            if (bill.user._id.toString() === req.user._id.toString() || req.user.isAdmin) {
                res.json(bill);
            } else {
                res.status(401).json({ message: 'Not authorized' });
            }
        } else {
            res.status(404).json({ message: 'Bill not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Download Invoice PDF
// @route   GET /api/bills/:id/pdf
// @access  Private
const downloadInvoice = async (req, res) => {
    try {
        const bill = await Bill.findById(req.params.id)
            .populate('user', 'name email')
            .populate('reservation');

        if (bill) {
            // Ensure owner or admin
            if (bill.user._id.toString() === req.user._id.toString() || req.user.isAdmin) {
                res.setHeader('Content-Type', 'application/pdf');
                res.setHeader('Content-Disposition', `attachment; filename=invoice-${bill._id}.pdf`);
                generateInvoicePDF(bill, res);
            } else {
                res.status(401).json({ message: 'Not authorized' });
            }
        } else {
            res.status(404).json({ message: 'Bill not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    generateBill,
    getMyBills,
    getBillById,
    downloadInvoice
};
