const Student = require('../models/Student');
const Room = require('../models/Room');
const Complaint = require('../models/Complaint');

// @desc    Get system statistics
// @route   GET /api/stats
const getStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    
    const rooms = await Room.find({});
    const totalRooms = rooms.length;
    let totalBeds = 0;
    let occupiedBeds = 0;
    
    rooms.forEach(room => {
        totalBeds += room.capacity;
        occupiedBeds += room.occupancy;
    });

    const pendingComplaints = await Complaint.countDocuments({ status: 'pending' });

    res.json({
      success: true,
      data: {
        totalStudents,
        totalRooms,
        totalBeds,
        occupiedBeds,
        availableBeds: totalBeds - occupiedBeds,
        pendingComplaints
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStats };
