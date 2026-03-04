const express = require('express');
const router = express.Router();
const {
    getDeliveries,
    getDeliveryById,
    createDelivery,
    updateDelivery,
    deleteDelivery,
    validateDelivery
} = require('../controllers/deliveryController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getDeliveries)
    .post(protect, createDelivery);

router.route('/:id')
    .get(protect, getDeliveryById)
    .put(protect, updateDelivery)
    .delete(protect, deleteDelivery);

router.post('/:id/validate', protect, validateDelivery);

module.exports = router;
