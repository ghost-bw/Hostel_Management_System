const mongoose = require('mongoose');

const noticeSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    targetRole: { 
      type: String, 
      enum: ['all', 'student', 'staff', 'admin'], 
      default: 'all' 
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notice', noticeSchema);
