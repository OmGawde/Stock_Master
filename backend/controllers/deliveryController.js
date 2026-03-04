const Delivery = require('../models/Delivery');
const Product = require('../models/Product');
const MoveHistory = require('../models/MoveHistory');

// @desc    Get all deliveries
// @route   GET /api/deliveries
// @access  Private
const getDeliveries = async (req, res) => {
    try {
        const deliveries = await Delivery.find({}).populate('products.productId', 'name sku unit');
        res.json(deliveries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get delivery by ID
// @route   GET /api/deliveries/:id
// @access  Private
const getDeliveryById = async (req, res) => {
    try {
        const delivery = await Delivery.findById(req.params.id).populate('products.productId', 'name sku unit');
        if (delivery) {
            res.json(delivery);
        } else {
            res.status(404).json({ message: 'Delivery not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a delivery
// @route   POST /api/deliveries
// @access  Private
const createDelivery = async (req, res) => {
    try {
        const { deliveryNumber, customer, scheduledDate, products, status } = req.body;

        const deliveryExists = await Delivery.findOne({ deliveryNumber });
        if (deliveryExists) {
            return res.status(400).json({ message: 'Delivery number already exists' });
        }

        const delivery = new Delivery({
            deliveryNumber,
            customer,
            scheduledDate,
            products,
            status: status || 'Draft'
        });

        const createdDelivery = await delivery.save();
        res.status(201).json(createdDelivery);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a delivery
// @route   PUT /api/deliveries/:id
// @access  Private
const updateDelivery = async (req, res) => {
    try {
        const { deliveryNumber, customer, scheduledDate, products, status } = req.body;

        const delivery = await Delivery.findById(req.params.id);

        if (delivery) {
            if (delivery.status === 'Done') {
                return res.status(400).json({ message: 'Cannot update a completed delivery' });
            }

            delivery.deliveryNumber = deliveryNumber || delivery.deliveryNumber;
            delivery.customer = customer || delivery.customer;
            delivery.scheduledDate = scheduledDate || delivery.scheduledDate;
            if (products) delivery.products = products;
            if (status) delivery.status = status;

            const updatedDelivery = await delivery.save();
            res.json(updatedDelivery);
        } else {
            res.status(404).json({ message: 'Delivery not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a delivery
// @route   DELETE /api/deliveries/:id
// @access  Private
const deleteDelivery = async (req, res) => {
    try {
        const delivery = await Delivery.findById(req.params.id);

        if (delivery) {
            if (delivery.status === 'Done') {
                return res.status(400).json({ message: 'Cannot delete a completed delivery' });
            }
            await Delivery.deleteOne({ _id: req.params.id });
            res.json({ message: 'Delivery removed' });
        } else {
            res.status(404).json({ message: 'Delivery not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Validate a delivery
// @route   POST /api/deliveries/:id/validate
// @access  Private
const validateDelivery = async (req, res) => {
    try {
        const delivery = await Delivery.findById(req.params.id);

        if (!delivery) {
            return res.status(404).json({ message: 'Delivery not found' });
        }

        if (delivery.status === 'Done') {
            return res.status(400).json({ message: 'Delivery is already validated' });
        }

        // Process each product in the delivery
        for (const item of delivery.products) {
            const product = await Product.findById(item.productId);

            if (product) {
                // Check if enough stock
                if (product.stock < item.quantity) {
                    return res.status(400).json({ message: `Not enough stock for ${product.name}` });
                }

                // Decrease stock
                product.stock -= item.quantity;
                await product.save();

                // Create move history
                await MoveHistory.create({
                    reference: delivery.deliveryNumber,
                    type: 'Delivery',
                    product: product._id,
                    quantity: item.quantity,
                    source: 'Warehouse',
                    destination: delivery.customer,
                    status: 'Done'
                });
            }
        }

        // Update delivery status
        delivery.status = 'Done';
        const updatedDelivery = await delivery.save();

        res.json(updatedDelivery);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getDeliveries,
    getDeliveryById,
    createDelivery,
    updateDelivery,
    deleteDelivery,
    validateDelivery
};
