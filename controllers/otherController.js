// const OtherExpense = require("../models/OtherExpense");

// exports.createOtherExpense = async (req, res) => {
//   try {
//     console.log("📥 Body:", req.body);
//     console.log("📂 File:", req.file);

//     const other = new OtherExpense({
//       description: req.body.description,
//       amount: req.body.amount,
//       spentFor: req.body.spentFor,
//       proof: req.file ? req.file.path : null,
//     });

//     await other.save();
//     res.status(201).json({ message: "✅ Other expense saved!", other });
//   } catch (error) {
//     console.error("❌ Error saving other expense:", error);
//     res.status(500).json({ error: "Failed to save other expense" });
//   }
// };

const Other = require("../models/OtherExpense");

exports.createOtherExpense = async (req, res) => {
  try {
    const data = {
      ...req.body,
      proof: req.file ? req.file.filename : null,
    };

    const other = new Other(data);
    await other.save();

    res.status(201).json({ message: "Other expense saved", other });
  } catch (error) {
    console.error("Error saving other expense:", error);
    res.status(500).json({ error: "Failed to save other expense" });
  }
};


