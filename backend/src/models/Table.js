const mongoose = require('mongoose');

const tableSchema = mongoose.Schema(
    {
        number: { type: Number, required: true, unique: true },
        capacity: { type: Number, required: true },
        status: { 
            type: String, 
            required: true, 
            enum: ['available', 'occupied', 'reserved'],
            default: 'available'
        },
        location: { type: String, required: true }, // e.g., 'Indoor', 'Terrace', 'VIP'
    },
    { timestamps: true }
);

const Table = mongoose.model('Table', tableSchema);
module.exports = Table;
