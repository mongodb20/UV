const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { ensureAdmin } = require('../middleware/authMiddleware');

router.get('/dashboard', ensureAdmin, adminController.getDashboard);
router.post('/complaint/status/:id', ensureAdmin, adminController.updateStatus);
router.get('/complaints/resolved', ensureAdmin, adminController.getResolvedComplaints);

module.exports = router;