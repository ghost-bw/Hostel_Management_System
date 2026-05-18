const Fee = require('../models/Fee');
const Student = require('../models/Student');
const { createNotification } = require('./notificationController');

// @desc    Get all fees
// @route   GET /api/fees
const getFees = async (req, res) => {
  try {
    let query = {};
    
    // If student, only show their fees
    if (req.user.role === 'student') {
        const student = await Student.findOne({ user: req.user._id });
        if (student) {
            query = { student: student._id };
        } else {
            return res.json({ success: true, data: [] });
        }
    }

    const fees = await Fee.find(query).populate({
        path: 'student',
        populate: { path: 'user', select: 'name' }
    });
    res.json({ success: true, data: fees });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit new fee payment (Student)
// @route   POST /api/fees/submit
const createFeeSubmission = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id });
    if (!student) {
        return res.status(404).json({ message: 'Student profile not found' });
    }

    const { title, amount, receipt } = req.body;
    
    const fee = await Fee.create({
      student: student._id,
      title,
      amount,
      receipt,
      status: 'pending'
    });

    res.status(201).json({ success: true, data: fee });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update fee status (Admin Approval)
// @route   PUT /api/fees/:id/status
const updateFeeStatus = async (req, res) => {
  try {
    const fee = await Fee.findById(req.params.id);

    if (fee) {
      const { status } = req.body;
      fee.status = status;
      
      if (status === 'paid') {
        fee.paidAt = Date.now();
      }

      const updatedFee = await fee.save();
      
      // Notify student
      const populatedFee = await Fee.findById(fee._id).populate({
          path: 'student',
          populate: { path: 'user' }
      });

      if (populatedFee.student && populatedFee.student.user) {
          const message = status === 'paid' 
            ? `Your fee payment of $${fee.amount} for "${fee.title}" has been APPROVED.`
            : `Your fee payment for "${fee.title}" was NOT APPROVED. Please check and re-submit.`;
          
          await createNotification(
              populatedFee.student.user._id, 
              message,
              'fee'
          );
      }

      res.json({ success: true, data: updatedFee });
    } else {
      res.status(404).json({ message: 'Fee record not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getFees, updateFeeStatus, createFeeSubmission };
