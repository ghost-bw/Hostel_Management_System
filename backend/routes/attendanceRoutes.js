const express = require('express');
const router = express.Router();
const { getAttendance, markAttendance } = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getAttendance);
router.post('/', authorize('admin', 'super_admin', 'staff'), markAttendance);

module.exports = router;
