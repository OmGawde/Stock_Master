const express = require('express');
const router = express.Router();
const { getMoves } = require('../controllers/moveController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getMoves);

module.exports = router;
