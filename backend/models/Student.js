const mongoose = require('mongoose');

const studentSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    enrollmentNo: { type: String, required: true, unique: true },
    course: { type: String },
    branch: { type: String },
    phone: { type: String },
    guardianName: { type: String },
    guardianPhone: { type: String },
    address: { type: String },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
