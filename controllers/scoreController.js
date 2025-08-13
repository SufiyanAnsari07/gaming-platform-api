const Score = require("../models/Score");
const User = require("../models/User");

exports.findScore = async (req, res) => {
    try {
        const { emailId, profit, loss, time } = req.body;

        if (profit <= 0 || loss <= 0 || time <= 0) {
            return res.status(400).json({ success: false, message: "Values must be positive integers" });
        }

        const user = await User.findOne({ emailId });
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        const count = await Score.countDocuments({ emailId });
        if (count >= 2) {
            return res.status(429).json({ success: false, message: "API hit limit reached for this user" });
        }

        const score = (profit * 100) / (loss * time);
        await Score.create({ emailId, profit, loss, time, score });

        res.status(200).json({ success: true, message: "Score calculated", data: { emailId, score } });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
