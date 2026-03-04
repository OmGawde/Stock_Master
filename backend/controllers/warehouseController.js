const Warehouse = require('../models/Warehouse');

// @desc    Get all warehouses
// @route   GET /api/warehouses
// @access  Private
const getWarehouses = async (req, res) => {
    try {
        const warehouses = await Warehouse.find({});
        res.json(warehouses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a warehouse
// @route   POST /api/warehouses
// @access  Private
const createWarehouse = async (req, res) => {
    try {
        const { name, shortCode, address } = req.body;

        const warehouseExists = await Warehouse.findOne({ shortCode });
        if (warehouseExists) {
            return res.status(400).json({ message: 'Warehouse with this short code already exists' });
        }

        const warehouse = new Warehouse({
            name,
            shortCode,
            address,
        });

        const createdWarehouse = await warehouse.save();
        res.status(201).json(createdWarehouse);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a warehouse
// @route   PUT /api/warehouses/:id
// @access  Private
const updateWarehouse = async (req, res) => {
    try {
        const { name, shortCode, address } = req.body;

        const warehouse = await Warehouse.findById(req.params.id);

        if (warehouse) {
            warehouse.name = name || warehouse.name;
            warehouse.shortCode = shortCode || warehouse.shortCode;
            warehouse.address = address || warehouse.address;

            const updatedWarehouse = await warehouse.save();
            res.json(updatedWarehouse);
        } else {
            res.status(404).json({ message: 'Warehouse not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a warehouse
// @route   DELETE /api/warehouses/:id
// @access  Private
const deleteWarehouse = async (req, res) => {
    try {
        const warehouse = await Warehouse.findById(req.params.id);

        if (warehouse) {
            await Warehouse.deleteOne({ _id: req.params.id });
            res.json({ message: 'Warehouse removed' });
        } else {
            res.status(404).json({ message: 'Warehouse not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getWarehouses,
    createWarehouse,
    updateWarehouse,
    deleteWarehouse,
};
