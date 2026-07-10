const MenuItem = require('../models/MenuItem');

// @desc    Get all menu items
// @route   GET /api/menu
// @access  Public
const getMenuItems = async (req, res) => {
    const menuItems = await MenuItem.find({});
    res.json(menuItems);
};

// @desc    Create menu item
// @route   POST /api/menu
// @access  Private/Admin
const createMenuItem = async (req, res) => {
    const { name, category, price, description, isAvailable } = req.body;

    const menuItem = await MenuItem.create({
        name,
        category,
        price,
        description,
        isAvailable,
    });

    if (menuItem) {
        res.status(201).json(menuItem);
    } else {
        res.status(400).json({ message: 'Invalid menu item data' });
    }
};

// @desc    Update menu item
// @route   PUT /api/menu/:id
// @access  Private/Admin
const updateMenuItem = async (req, res) => {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
        menuItem.name = req.body.name || menuItem.name;
        menuItem.category = req.body.category || menuItem.category;
        menuItem.price = req.body.price || menuItem.price;
        menuItem.description = req.body.description || menuItem.description;
        menuItem.isAvailable = req.body.isAvailable !== undefined ? req.body.isAvailable : menuItem.isAvailable;

        const updatedMenuItem = await menuItem.save();
        res.json(updatedMenuItem);
    } else {
        res.status(404).json({ message: 'Menu item not found' });
    }
};

// @desc    Delete menu item
// @route   DELETE /api/menu/:id
// @access  Private/Admin
const deleteMenuItem = async (req, res) => {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
        await menuItem.deleteOne();
        res.json({ message: 'Menu item removed' });
    } else {
        res.status(404).json({ message: 'Menu item not found' });
    }
};

module.exports = {
    getMenuItems,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem,
};
