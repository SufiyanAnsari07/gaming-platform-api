const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.register = async (req, res) => {
    try {
        const { emailId, password } = req.body;

        if (!emailId || !password || password.length < 6) {
            return res.status(400).json({ success: false, message: "Invalid input" });
        }

        const userExists = await User.findOne({ emailId });
        if (userExists) {
            return res.status(409).json({ success: false, message: "Email already exists" });
        }

        const user = new User({ emailId, password });
        await user.save();
        res.status(201).json({ success: true, message: "User registered successfully" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { emailId, password } = req.body;
        const user = await User.findOne({ emailId });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }
        res.status(200).json({ success: true, message: "Login successful" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
