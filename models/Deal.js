const mongoose = require('mongoose');
const dealSchema = new mongoose.Schema({
  organizationId: mongoose.Schema.Types.ObjectId,
  dealCode: String,
  title: String,
  amount: mongoose.Schema.Types.Decimal128,
  status: String
}, { timestamps: true });
module.exports = mongoose.model('Deal', dealSchema);