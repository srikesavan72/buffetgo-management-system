const mongoose = require('mongoose');

const menuItemSchema = mongoose.Schema(
    {
        name: { type: String, required: true },
        category: {
            type: String,
            required: true,
            enum: ['Starters', 'Main Course', 'Desserts', 'Beverages'],
        },
        price: { type: Number, required: true, min: 0 },
        description: { type: String },
        isAvailable: { type: Boolean, required: true, default: true },
    },
    { timestamps: true }
);

const MenuItem = mongoose.model('MenuItem', menuItemSchema);
module.exports = MenuItem;
