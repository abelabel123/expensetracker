const mongoose = require('mongoose');

const travelSchema = new mongoose.Schema({
  mode: String,
  origin: String,
  destination: String,
  amount: Number,
  spentFor: String,
  proof: String, 
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('TravelExpense', travelSchema);
