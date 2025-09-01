const mongoose = require('mongoose');

const accommodationSchema = new mongoose.Schema({
  hotelName: String,
  location: String,
  checkIn: String,
  checkOut: String,
  amount: Number,
  spentFor: String,
  proof: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('AccommodationExpense', accommodationSchema);
