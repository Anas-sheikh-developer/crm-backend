const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  organizationId: { type: mongoose.Schema.Types.ObjectId, required: true },
  leadCode: { type: String, required: true },
  firstName: { type: String, required: true },
  lastName: { type: String },
  email: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['new', 'contacted', 'qualified', 'converted', 'lost'],
    default: 'new'
  },
  budget: { type: mongoose.Schema.Types.Decimal128 },
  assignedTo: { type: mongoose.Schema.Types.ObjectId },
  description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);