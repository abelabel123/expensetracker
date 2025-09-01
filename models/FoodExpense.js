
const mongoose = require("mongoose");

const foodExpenseSchema = new mongoose.Schema({
  item: String,
  time: String,
  amount: Number,
  spentFor: String,
  proof: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("FoodExpense", foodExpenseSchema);
