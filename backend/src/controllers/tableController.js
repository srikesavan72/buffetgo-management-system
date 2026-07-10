const Table = require('../models/Table');

// @desc    Get all tables
// @route   GET /api/tables
// @access  Public
const getTables = async (req, res) => {
    try {
        const tables = await Table.find({});
        res.json(tables);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get table by ID
// @route   GET /api/tables/:id
// @access  Public
const getTableById = async (req, res) => {
    try {
        const table = await Table.findById(req.params.id);
        if (table) {
            res.json(table);
        } else {
            res.status(404).json({ message: 'Table not found' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create a table
// @route   POST /api/tables
// @access  Private/Admin
const createTable = async (req, res) => {
    const { number, capacity, status, location } = req.body;

    try {
        const tableExists = await Table.findOne({ number });

        if (tableExists) {
            return res.status(400).json({ message: 'Table already exists' });
        }

        const table = await Table.create({
            number,
            capacity,
            status,
            location,
        });

        res.status(201).json(table);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update a table
// @route   PUT /api/tables/:id
// @access  Private/Admin
const updateTable = async (req, res) => {
    try {
        const table = await Table.findById(req.params.id);

        if (table) {
            table.number = req.body.number || table.number;
            table.capacity = req.body.capacity || table.capacity;
            table.status = req.body.status || table.status;
            table.location = req.body.location || table.location;

            const updatedTable = await table.save();
            res.json(updatedTable);
        } else {
            res.status(404).json({ message: 'Table not found' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Delete a table
// @route   DELETE /api/tables/:id
// @access  Private/Admin
const deleteTable = async (req, res) => {
    try {
        const table = await Table.findById(req.params.id);

        if (table) {
            await table.deleteOne();
            res.json({ message: 'Table removed' });
        } else {
            res.status(404).json({ message: 'Table not found' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getTables,
    getTableById,
    createTable,
    updateTable,
    deleteTable,
};
