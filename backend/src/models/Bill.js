const mongoose = require('mongoose');

const billSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        reservation: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Reservation',
        },
        subTotal: { type: Number, required: true, min: 0 },
        tax: { type: Number, required: true, min: 0 },
        grandTotal: { type: Number, required: true, min: 0 },
        totalAmount: { type: Number, required: true, min: 0 }, // Backwards compatibility
        paymentStatus: {
            type: String,
            required: true,
            enum: ['unpaid', 'paid', 'refunded'],
            default: 'unpaid',
        },
        paymentMethod: {
            type: String,
            enum: ['cash', 'card', 'online'],
        },
    },
    { timestamps: true }
);

const Bill = mongoose.model('Bill', billSchema);
module.exports = Bill;
