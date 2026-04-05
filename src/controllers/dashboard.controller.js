const Record = require("../models/Record");

exports.summary = async (req, res) => {
  const income = await Record.aggregate([
    { $match: { type: "income", isDeleted: false } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  const expense = await Record.aggregate([
    { $match: { type: "expense", isDeleted: false } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  const totalIncome = income[0]?.total || 0;
  const totalExpense = expense[0]?.total || 0;

  res.json({
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
  });
};