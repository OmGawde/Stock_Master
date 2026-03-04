const Receipt = require('../models/Receipt');
const Product = require('../models/Product');
const MoveHistory = require('../models/MoveHistory');

// @desc    Get all receipts
// @route   GET /api/receipts
// @access  Private
const getReceipts = async (req, res) => {
    try {
        const receipts = await Receipt.find({}).populate('products.productId', 'name sku unit');
        res.json(receipts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get receipt by ID
// @route   GET /api/receipts/:id
// @access  Private
const getReceiptById = async (req, res) => {
    try {
        const receipt = await Receipt.findById(req.params.id).populate('products.productId', 'name sku unit');
        if (receipt) {
            res.json(receipt);
        } else {
            res.status(404).json({ message: 'Receipt not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a receipt
// @route   POST /api/receipts
// @access  Private
const createReceipt = async (req, res) => {
    try {
        const { receiptNumber, vendor, scheduledDate, products, status } = req.body;

        const receiptExists = await Receipt.findOne({ receiptNumber });
        if (receiptExists) {
            return res.status(400).json({ message: 'Receipt number already exists' });
        }

        const receipt = new Receipt({
            receiptNumber,
            vendor,
            scheduledDate,
            products,
            status: status || 'Draft'
        });

        const createdReceipt = await receipt.save();
        res.status(201).json(createdReceipt);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a receipt
// @route   PUT /api/receipts/:id
// @access  Private
const updateReceipt = async (req, res) => {
    try {
        const { receiptNumber, vendor, scheduledDate, products, status } = req.body;

        const receipt = await Receipt.findById(req.params.id);

        if (receipt) {
            // Cannot update if already done
            if (receipt.status === 'Done') {
                return res.status(400).json({ message: 'Cannot update a completed receipt' });
            }

            receipt.receiptNumber = receiptNumber || receipt.receiptNumber;
            receipt.vendor = vendor || receipt.vendor;
            receipt.scheduledDate = scheduledDate || receipt.scheduledDate;
            if (products) receipt.products = products;
            if (status) receipt.status = status;

            const updatedReceipt = await receipt.save();
            res.json(updatedReceipt);
        } else {
            res.status(404).json({ message: 'Receipt not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a receipt
// @route   DELETE /api/receipts/:id
// @access  Private
const deleteReceipt = async (req, res) => {
    try {
        const receipt = await Receipt.findById(req.params.id);

        if (receipt) {
            if (receipt.status === 'Done') {
                return res.status(400).json({ message: 'Cannot delete a completed receipt' });
            }
            await Receipt.deleteOne({ _id: req.params.id });
            res.json({ message: 'Receipt removed' });
        } else {
            res.status(404).json({ message: 'Receipt not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Validate a receipt
// @route   POST /api/receipts/:id/validate
// @access  Private
const validateReceipt = async (req, res) => {
    try {
        const receipt = await Receipt.findById(req.params.id);

        if (!receipt) {
            return res.status(404).json({ message: 'Receipt not found' });
        }

        if (receipt.status === 'Done') {
            return res.status(400).json({ message: 'Receipt is already validated' });
        }

        // Process each product in the receipt
        for (const item of receipt.products) {
            const product = await Product.findById(item.productId);

            if (product) {
                // Increase stock
                product.stock += item.quantity;
                await product.save();

                // Create move history
                await MoveHistory.create({
                    reference: receipt.receiptNumber,
                    type: 'Receipt',
                    product: product._id,
                    quantity: item.quantity,
                    source: receipt.vendor,
                    destination: 'Warehouse',
                    status: 'Done'
                });
            }
        }

        // Update receipt status
        receipt.status = 'Done';
        const updatedReceipt = await receipt.save();

        res.json(updatedReceipt);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getReceipts,
    getReceiptById,
    createReceipt,
    updateReceipt,
    deleteReceipt,
    validateReceipt
};
