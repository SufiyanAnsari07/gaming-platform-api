const mongoose = require("mongoose");

const prizeSchema = new mongoose.Schema({
    emailId: String,
    score: Number,
    prize: Number
});

module.exports = mongoose.model("Prize", prizeSchema);
