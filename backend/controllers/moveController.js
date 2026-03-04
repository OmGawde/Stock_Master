const MoveHistory = require('../models/MoveHistory');

// @desc    Get all movements
// @route   GET /api/moves
// @access  Private
const getMoves = async (req, res) => {
    try {
        // Build query object based on filters
        let query = {};

        if (req.query.product) {
            query.product = req.query.product;
        }
        if (req.query.type) {
            query.type = req.query.type;
        }
        if (req.query.startDate && req.query.endDate) {
            query.date = {
                $gte: new Date(req.query.startDate),
                $lte: new Date(req.query.endDate),
            };
        }

        const moves = await MoveHistory.find(query)
            .populate('product', 'name sku unit')
            .sort({ date: -1 }); // newest first

        res.json(moves);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getMoves,
};
