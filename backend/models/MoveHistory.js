const mongoose = require('mongoose');

const moveHistorySchema = new mongoose.Schema({
    reference: { type: String, required: true },
    type: { type: String, enum: ['Receipt', 'Delivery', 'Transfer', 'Adjustment'], required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true },
    source: { type: String }, // e.g. location name or external vendor
    destination: { type: String }, // e.g. location name or external customer
    date: { type: Date, default: Date.now },
    status: { type: String, default: 'Done' }
}, { timestamps: true });

module.exports = mongoose.model('MoveHistory', moveHistorySchema);
