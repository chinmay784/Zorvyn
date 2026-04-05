const User = require("../models/User");
const bcrypt = require("bcryptjs");
const token = require("../utils/token");

exports.register = async (req, res) => {
  try {
    const { name, email, password ,role } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hash,
      role:role
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ message: "User not found" });

    if (user.status === "inactive")
      return res.status(403).json({ message: "User inactive" });

    const match = await bcrypt.compare(password, user.password);

    if (!match)
      return res.status(400).json({ message: "Wrong password" });

    res.json({ token: token(user), user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};