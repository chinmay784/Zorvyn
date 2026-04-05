const Record = require("../models/Record");

exports.create = async (req, res) => {
  const record = await Record.create({
    ...req.body,
    userId: req.user.id,
  });

  res.json(record);
};

exports.getAll = async (req, res) => {
  const { type, category, startDate, endDate } = req.query;

  let filter = { isDeleted: false };

  if (type) filter.type = type;
  if (category) filter.category = category;

  if (startDate && endDate) {
    filter.date = {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    };
  }

  const data = await Record.find(filter);
  res.json(data);
};

exports.update = async (req, res) => {
  const record = await Record.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(record);
};

exports.remove = async (req, res) => {
  await Record.findByIdAndUpdate(req.params.id, {
    isDeleted: true,
  });

  res.json({ message: "Deleted" });
};