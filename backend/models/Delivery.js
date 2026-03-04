const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema({
    deliveryNumber: { type: String, required: true, unique: true },
    customer: { type: String, required: true },
    scheduledDate: { type: Date, required: true },
    status: { type: String, enum: ['Draft', 'Waiting', 'Ready', 'Done'], default: 'Draft' },
    products: [{
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, required: true }
    }]
}, { timestamps: true });

module.exports = mongoose.model('Delivery', deliverySchema);
