const express = require('express');
const router = express.Router();
const { getHostels, getRoomsByHostel, createRoom, allocateStudent, deallocateStudent } = require('../controllers/hostelController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getHostels);
router.get('/:id/rooms', getRoomsByHostel);
router.post('/:id/rooms', authorize('admin', 'super_admin'), createRoom);
router.post('/:id/rooms/:roomId/allocate', authorize('admin', 'super_admin'), allocateStudent);
router.post('/:id/rooms/:roomId/deallocate', authorize('admin', 'super_admin'), deallocateStudent);

module.exports = router;
