const mongoose = require('mongoose');

const feeSchema = mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Student' },
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    dueDate: { type: Date },
    status: { 
      type: String, 
      enum: ['paid', 'unpaid', 'pending', 'rejected'], 
      default: 'unpaid' 
    },
    receipt: { type: String },
    paidAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Fee', feeSchema);
