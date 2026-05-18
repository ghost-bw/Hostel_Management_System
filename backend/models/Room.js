const mongoose = require('mongoose');

const roomSchema = mongoose.Schema(
  {
    hostel: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Hostel' },
    roomNumber: { type: String, required: true },
    floor: { type: String },
    roomType: { type: String, default: 'Double' },
    capacity: { type: Number, required: true },
    occupancy: { type: Number, default: 0 },
    status: { type: String, enum: ['available', 'full'], default: 'available' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Room', roomSchema);
