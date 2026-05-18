const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

// @desc    Get attendance records
// @route   GET /api/attendance
const getAttendance = async (req, res) => {
  try {
    let query = {};
    const { date, studentId } = req.query;

    if (req.user.role === 'student') {
        const student = await Student.findOne({ user: req.user._id });
        query.student = student._id;
    } else if (studentId) {
        query.student = studentId;
    }

    if (date) {
        const start = new Date(date);
        start.setHours(0, 0, 0, 0);
        const end = new Date(date);
        end.setHours(23, 59, 59, 999);
        query.date = { $gte: start, $lte: end };
    }

    const records = await Attendance.find(query)
        .populate({
            path: 'student',
            populate: { path: 'user', select: 'name' }
        })
        .sort({ date: -1 });

    res.json({ success: true, data: records });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark attendance
// @route   POST /api/attendance
const markAttendance = async (req, res) => {
  try {
    const { studentId, date, status } = req.body;

    const attendanceDate = new Date(date);
    attendanceDate.setHours(12, 0, 0, 0); // Normalize time to midday

    const record = await Attendance.findOneAndUpdate(
        { student: studentId, date: attendanceDate },
        { 
            status, 
            markedBy: req.user._id 
        },
        { upsert: true, new: true }
    );

    res.json({ success: true, data: record });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getAttendance, markAttendance };
