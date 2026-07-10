const mongoose = require('mongoose');

const inventorySchema = mongoose.Schema(
    {
        itemName: { type: String, required: true, unique: true },
        category: { type: String, required: true },
        quantity: { type: Number, required: true, default: 0 },
        unit: { type: String, required: true }, // e.g., kg, liters, units
        reorderLevel: { type: Number, required: true, default: 10 },
        pricePerUnit: { type: Number, required: true, default: 0 },
        supplier: {
            name: { type: String, required: true },
            contact: { type: String },
            email: { type: String },
            address: { type: String }
        }
    },
    { timestamps: true }
);

const Inventory = mongoose.model('Inventory', inventorySchema);
module.exports = Inventory;
