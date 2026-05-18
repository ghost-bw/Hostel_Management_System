const Student = require('../models/Student');
const User = require('../models/User');

// @desc    Get all students
// @route   GET /api/students
const getStudents = async (req, res) => {
  try {
    const students = await Student.find({}).populate('user', 'name email');
    res.json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a student
// @route   POST /api/students
const createStudent = async (req, res) => {
  try {
    const { name, email, enrollmentNo, course, branch, phone, guardianName, guardianPhone, address } = req.body;

    // Check if user exists
    let user = await User.findOne({ email });
    if (!user) {
        // Create user if not exists (usually admin adds students)
        // Default password could be enrollmentNo
        user = await User.create({
            name,
            email,
            password: enrollmentNo,
            role: 'student'
        });
    }

    const student = await Student.create({
      user: user._id,
      enrollmentNo,
      course,
      branch,
      phone,
      guardianName,
      guardianPhone,
      address,
    });

    res.status(201).json({ success: true, data: student });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a student
// @route   PUT /api/students/:id
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      student.enrollmentNo = req.body.enrollmentNo || student.enrollmentNo;
      student.course = req.body.course || student.course;
      student.branch = req.body.branch || student.branch;
      student.phone = req.body.phone || student.phone;
      student.guardianName = req.body.guardianName || student.guardianName;
      student.guardianPhone = req.body.guardianPhone || student.guardianPhone;
      student.address = req.body.address || student.address;
      student.status = req.body.status || student.status;

      const updatedStudent = await student.save();
      res.json({ success: true, data: updatedStudent });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a student
// @route   DELETE /api/students/:id
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      await student.deleteOne();
      res.json({ success: true, message: 'Student removed' });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStudents, createStudent, updateStudent, deleteStudent };
