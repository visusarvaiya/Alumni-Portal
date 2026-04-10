const express = require('express');
const router = express.Router();
const { loginSuperAdmin, getDashboardStats } = require('../controllers/superAdminController');
const { protect } = require('../middleware/authMiddleware');

router.post('/login', loginSuperAdmin);
router.get('/stats', protect, getDashboardStats);

module.exports = router;
