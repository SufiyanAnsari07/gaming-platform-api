const validator = require("validator");

/**
 * Middleware to validate registration, login, and score inputs.
 * Usage: Pass validation type when using in routes.
 */
module.exports = (type) => {
    return (req, res, next) => {
        const { emailId, password, profit, loss, time } = req.body;

        if (type === "register" || type === "login") {
            if (!emailId || !validator.isEmail(emailId)) {
                return res.status(400).json({ success: false, message: "Invalid or missing email" });
            }
            if (!password || password.length < 6) {
                return res.status(400).json({ success: false, message: "Password must be at least 6 characters long" });
            }
        }

        if (type === "score") {
            if (!emailId || !validator.isEmail(emailId)) {
                return res.status(400).json({ success: false, message: "Invalid or missing email" });
            }
            if (!Number.isInteger(profit) || profit <= 0) {
                return res.status(400).json({ success: false, message: "Profit must be a positive integer" });
            }
            if (!Number.isInteger(loss) || loss <= 0) {
                return res.status(400).json({ success: false, message: "Loss must be a positive integer" });
            }
            if (!Number.isInteger(time) || time <= 0) {
                return res.status(400).json({ success: false, message: "Time must be a positive integer" });
            }
        }

        next();
    };
};
