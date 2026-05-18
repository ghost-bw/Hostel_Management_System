const express = require('express');
const router = express.Router();
const { getStudents, createStudent, updateStudent, deleteStudent } = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', authorize('admin', 'super_admin'), getStudents);
router.post('/', authorize('admin', 'super_admin'), createStudent);
router.put('/:id', authorize('admin', 'super_admin'), updateStudent);
router.delete('/:id', authorize('admin', 'super_admin'), deleteStudent);

module.exports = router;
