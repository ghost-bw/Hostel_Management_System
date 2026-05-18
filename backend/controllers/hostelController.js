const Hostel = require('../models/Hostel');
const Room = require('../models/Room');

// @desc    Get all hostels
// @route   GET /api/hostels
const getHostels = async (req, res) => {
  try {
    const hostels = await Hostel.find({});
    res.json({ success: true, data: hostels });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const Student = require('../models/Student');

// @desc    Get rooms of a hostel with occupants
// @route   GET /api/hostels/:id/rooms
const getRoomsByHostel = async (req, res) => {
  try {
    const rooms = await Room.find({ hostel: req.params.id });
    
    // Get students for each room to show current occupants
    const roomsWithOccupants = await Promise.all(rooms.map(async (room) => {
        const occupants = await Student.find({ room: room._id }).populate('user', 'name email');
        return { ...room._doc, occupants };
    }));

    res.json({ success: true, data: roomsWithOccupants });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a room
// @route   POST /api/hostels/:id/rooms
const createRoom = async (req, res) => {
    try {
        const { roomNumber, floor, roomType, capacity } = req.body;
        const room = await Room.create({
            hostel: req.params.id,
            roomNumber,
            floor,
            roomType,
            capacity
        });
        res.status(201).json({ success: true, data: room });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Allocate student to room
// @route   POST /api/hostels/:id/rooms/:roomId/allocate
const allocateStudent = async (req, res) => {
    try {
        const { studentId } = req.body;
        const room = await Room.findById(req.params.roomId);
        const student = await Student.findById(studentId);

        if (!room || !student) {
            return res.status(404).json({ message: 'Room or Student not found' });
        }

        if (room.occupancy >= room.capacity) {
            return res.status(400).json({ message: 'Room is at full capacity' });
        }

        if (student.room) {
            return res.status(400).json({ message: 'Student is already allocated to a room' });
        }

        student.room = room._id;
        await student.save();

        room.occupancy += 1;
        if (room.occupancy === room.capacity) {
            room.status = 'full';
        }
        await room.save();

        res.json({ success: true, message: 'Student allocated successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Deallocate student from room
// @route   POST /api/hostels/:id/rooms/:roomId/deallocate
const deallocateStudent = async (req, res) => {
    try {
        const { studentId } = req.body;
        const room = await Room.findById(req.params.roomId);
        const student = await Student.findById(studentId);

        if (!room || !student) {
            return res.status(404).json({ message: 'Room or Student not found' });
        }

        student.room = undefined;
        await student.save();

        room.occupancy = Math.max(0, room.occupancy - 1);
        room.status = 'available';
        await room.save();

        res.json({ success: true, message: 'Student deallocated successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

module.exports = { getHostels, getRoomsByHostel, createRoom, allocateStudent, deallocateStudent };
