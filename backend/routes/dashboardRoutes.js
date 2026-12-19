const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { authenticate, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/stats', authenticate, requireRole('seller', 'admin'), dashboardController.getStats);

module.exports = router;
