const express = require('express');
const router = express.Router();
const { getFees, updateFeeStatus, createFeeSubmission } = require('../controllers/feeController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getFees);
router.post('/submit', authorize('student'), createFeeSubmission);
router.put('/:id/status', authorize('admin', 'super_admin'), updateFeeStatus);

module.exports = router;
