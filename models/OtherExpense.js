const mongoose = require('mongoose');

const otherSchema = new mongoose.Schema({
  description: String,
  amount: Number,
  spentFor: String,
  proof: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('OtherExpense', otherSchema);
