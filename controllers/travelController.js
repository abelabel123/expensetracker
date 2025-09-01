const Travel = require("../models/TravelExpense");

exports.createTravel = async (req, res) => {
  try {
    const data = {
      ...req.body, // all form fields (mode, origin, destination, amount, spentFor)
      proof: req.file ? req.file.filename : null, // file if uploaded
    };

    const travel = new Travel(data);
    await travel.save();

    res.status(201).json({ message: "✅ Travel expense saved", travel });
  } catch (err) {
    console.error("Error saving travel:", err);
    res.status(500).json({ error: "❌ Failed to save travel expense" });
  }
};
