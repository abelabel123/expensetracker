// controllers/foodController.js
const FoodExpense = require("../models/FoodExpense");

exports.createFoodExpense = async (req, res) => {
  try {
    console.log("📥 Body:", req.body);
    console.log("📂 File:", req.file);

    const food = new FoodExpense({
      item: req.body.item,
      time: req.body.time,
      amount: req.body.amount,
      spentFor: req.body.spentFor,
      proof: req.file ? req.file.path : null,
    });

    await food.save();
    res.status(201).json({ message: "✅ Food expense saved!", food });
  } catch (error) {
    console.error("❌ Error saving food:", error);
    res.status(500).json({ error: "Failed to save food expense" });
  }
};
