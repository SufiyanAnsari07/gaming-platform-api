const Score = require("../models/Score");
const Prize = require("../models/Prize");

exports.allLeaderboard = async (req, res) => {
    try {
        const scores = await Score.find().sort({ score: 1 });
        res.status(200).json({ success: true, data: scores });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.topUsers = async (req, res) => {
    try {
        const topUsers = await Score.aggregate([
            { $group: { _id: "$emailId", maxScore: { $max: "$score" } } },
            { $sort: { maxScore: -1 } },
            { $limit: 3 }
        ]);

        const prizes = [100, 50, 25];
        const prizeData = topUsers.map((user, i) => ({
            emailId: user._id,
            score: user.maxScore,
            prize: prizes[i]
        }));

        await Prize.deleteMany({});
        await Prize.insertMany(prizeData);

        res.status(200).json({ success: true, data: prizeData });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
