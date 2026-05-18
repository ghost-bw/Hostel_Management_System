const express = require('express');
const router = express.Router();
const { getNotices, createNotice, deleteNotice } = require('../controllers/noticeController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getNotices);
router.post('/', authorize('admin', 'super_admin'), createNotice);
router.delete('/:id', authorize('admin', 'super_admin'), deleteNotice);

module.exports = router;
