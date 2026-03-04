const express = require('express');
const router = express.Router();
const {
    getReceipts,
    getReceiptById,
    createReceipt,
    updateReceipt,
    deleteReceipt,
    validateReceipt
} = require('../controllers/receiptController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getReceipts)
    .post(protect, createReceipt);

router.route('/:id')
    .get(protect, getReceiptById)
    .put(protect, updateReceipt)
    .delete(protect, deleteReceipt);

router.post('/:id/validate', protect, validateReceipt);

module.exports = router;
