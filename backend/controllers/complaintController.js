const Complaint = require('../models/Complaint');
const Student = require('../models/Student');
const { createNotification } = require('./notificationController');

// @desc    Get all complaints
// @route   GET /api/complaints
const getComplaints = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'student') {
        const student = await Student.findOne({ user: req.user._id });
        if (student) {
            query = { student: student._id };
        } else {
            return res.json({ success: true, data: [] });
        }
    }

    const complaints = await Complaint.find(query).populate({
        path: 'student',
        populate: { path: 'user', select: 'name' }
    });
    res.json({ success: true, data: complaints });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a complaint
// @route   POST /api/complaints
const createComplaint = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id });
    if (!student) {
        return res.status(404).json({ message: 'Student profile not found' });
    }

    const { title, description, category, priority } = req.body;
    const complaint = await Complaint.create({
      student: student._id,
      title,
      description,
      category,
      priority,
    });

    res.status(201).json({ success: true, data: complaint });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id
const updateComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (complaint) {
      complaint.status = req.body.status || complaint.status;
      const updatedComplaint = await complaint.save();
      
      // Notify student
      const populatedComplaint = await Complaint.findById(complaint._id).populate({
          path: 'student',
          populate: { path: 'user' }
      });
      if (populatedComplaint.student && populatedComplaint.student.user) {
          await createNotification(
              populatedComplaint.student.user._id, 
              `Your complaint "${complaint.title}" has been updated to ${complaint.status}.`,
              'complaint'
          );
      }

      res.json({ success: true, data: updatedComplaint });
    } else {
      res.status(404).json({ message: 'Complaint not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getComplaints, createComplaint, updateComplaint };
