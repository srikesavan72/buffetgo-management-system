const Inventory = require('../models/Inventory');

// @desc    Get all inventory items
// @route   GET /api/inventory
// @access  Private/Admin
const getInventory = async (req, res) => {
    try {
        const inventory = await Inventory.find({});
        res.json(inventory);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create inventory item
// @route   POST /api/inventory
// @access  Private/Admin
const createInventoryItem = async (req, res) => {
    try {
        const { itemName, category, quantity, unit, reorderLevel, pricePerUnit, supplier } = req.body;

        const itemExists = await Inventory.findOne({ itemName });

        if (itemExists) {
            return res.status(400).json({ message: 'Item already exists' });
        }

        const inventoryItem = await Inventory.create({
            itemName,
            category,
            quantity,
            unit,
            reorderLevel,
            pricePerUnit,
            supplier
        });

        if (inventoryItem) {
            res.status(201).json(inventoryItem);
        } else {
            res.status(400).json({ message: 'Invalid item data' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update inventory item
// @route   PUT /api/inventory/:id
// @access  Private/Admin
const updateInventoryItem = async (req, res) => {
    try {
        const item = await Inventory.findById(req.params.id);

        if (item) {
            item.itemName = req.body.itemName || item.itemName;
            item.category = req.body.category || item.category;
            item.quantity = req.body.quantity !== undefined ? req.body.quantity : item.quantity;
            item.unit = req.body.unit || item.unit;
            item.reorderLevel = req.body.reorderLevel !== undefined ? req.body.reorderLevel : item.reorderLevel;
            item.pricePerUnit = req.body.pricePerUnit !== undefined ? req.body.pricePerUnit : item.pricePerUnit;
            item.supplier = req.body.supplier || item.supplier;

            const updatedItem = await item.save();
            res.json(updatedItem);
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete inventory item
// @route   DELETE /api/inventory/:id
// @access  Private/Admin
const deleteInventoryItem = async (req, res) => {
    try {
        const item = await Inventory.findById(req.params.id);

        if (item) {
            await item.deleteOne();
            res.json({ message: 'Item removed' });
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get low stock items
// @route   GET /api/inventory/low-stock
// @access  Private/Admin
const getLowStockItems = async (req, res) => {
    try {
        const lowStockItems = await Inventory.find({
            $expr: { $lte: ['$quantity', '$reorderLevel'] }
        });
        res.json(lowStockItems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get inventory report
// @route   GET /api/inventory/report
// @access  Private/Admin
const getInventoryReport = async (req, res) => {
    try {
        const inventory = await Inventory.find({});
        
        const totalItems = inventory.length;
        const lowStockCount = inventory.filter(item => item.quantity <= item.reorderLevel).length;
        const outOfStockCount = inventory.filter(item => item.quantity === 0).length;
        const totalValue = inventory.reduce((acc, item) => acc + (item.quantity * item.pricePerUnit), 0);

        const categorySummary = inventory.reduce((acc, item) => {
            acc[item.category] = (acc[item.category] || 0) + (item.quantity * item.pricePerUnit);
            return acc;
        }, {});

        res.json({
            summary: {
                totalItems,
                lowStockCount,
                outOfStockCount,
                totalValue
            },
            categorySummary
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getInventory,
    createInventoryItem,
    updateInventoryItem,
    deleteInventoryItem,
    getLowStockItems,
    getInventoryReport,
};
