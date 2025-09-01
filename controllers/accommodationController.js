const AccommodationExpense = require("../models/AccommodationExpense");

exports.createAccommodationExpense = async (req, res) => {
  try {
    const { hotelName, location, checkIn, checkOut, amount, spentFor } = req.body;

    const newExpense = new AccommodationExpense({
      hotelName,
      location,
      checkIn,
      checkOut,
      amount,
      spentFor,
      proof: req.file ? `/uploads/${req.file.filename}` : null,
    });

    await newExpense.save();
    res.status(201).json(newExpense);
  } catch (error) {
    console.error("Error saving accommodation:", error);
    res.status(500).json({ error: "Failed to save accommodation" });
  }
};
