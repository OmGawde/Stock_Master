const Product = require('../models/Product');
const Receipt = require('../models/Receipt');
const Delivery = require('../models/Delivery');

// @desc    Get dashboard metrics
// @route   GET /api/dashboard
// @access  Private
const getDashboardMetrics = async (req, res) => {
    try {
        const totalProducts = await Product.countDocuments();
        const lowStockItems = await Product.countDocuments({ stock: { $in: [0, 1, 2, 3, 4, 5] } }); // Or $lt: 10

        // Count pending receipts (status not Done)
        const pendingReceipts = await Receipt.countDocuments({ status: { $ne: 'Done' } });

        // Count pending deliveries
        const pendingDeliveries = await Delivery.countDocuments({ status: { $ne: 'Done' } });

        res.json({
            totalProducts,
            lowStockItems,
            pendingReceipts,
            pendingDeliveries
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDashboardMetrics,
};
