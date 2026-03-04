const Location = require('../models/Location');

// @desc    Get all locations
// @route   GET /api/locations
// @access  Private
const getLocations = async (req, res) => {
    try {
        const locations = await Location.find({}).populate('warehouseId', 'name shortCode');
        res.json(locations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a location
// @route   POST /api/locations
// @access  Private
const createLocation = async (req, res) => {
    try {
        const { name, shortCode, warehouseId } = req.body;

        const location = new Location({
            name,
            shortCode,
            warehouseId,
        });

        const createdLocation = await location.save();
        res.status(201).json(createdLocation);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a location
// @route   PUT /api/locations/:id
// @access  Private
const updateLocation = async (req, res) => {
    try {
        const { name, shortCode, warehouseId } = req.body;

        const location = await Location.findById(req.params.id);

        if (location) {
            location.name = name || location.name;
            location.shortCode = shortCode || location.shortCode;
            location.warehouseId = warehouseId || location.warehouseId;

            const updatedLocation = await location.save();
            res.json(updatedLocation);
        } else {
            res.status(404).json({ message: 'Location not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a location
// @route   DELETE /api/locations/:id
// @access  Private
const deleteLocation = async (req, res) => {
    try {
        const location = await Location.findById(req.params.id);

        if (location) {
            await Location.deleteOne({ _id: req.params.id });
            res.json({ message: 'Location removed' });
        } else {
            res.status(404).json({ message: 'Location not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getLocations,
    createLocation,
    updateLocation,
    deleteLocation,
};
