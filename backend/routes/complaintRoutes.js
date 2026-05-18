const express = require('express');
const router = express.Router();
const { getComplaints, createComplaint, updateComplaint } = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getComplaints);
router.post('/', authorize('student'), createComplaint);
router.put('/:id', authorize('admin', 'super_admin', 'staff'), updateComplaint);

module.exports = router;
