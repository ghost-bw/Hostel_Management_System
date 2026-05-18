const mongoose = require('mongoose');

const hostelSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    location: { type: String },
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hostel', hostelSchema);
