const express = require("express");
const { allLeaderboard, topUsers } = require("../controllers/leaderboardController");
const apiKeyMiddleware = require("../middleware/apiKeyMiddleware");
const router = express.Router();

router.get("/leaderboard-dataAll", allLeaderboard);
router.get("/top-user", apiKeyMiddleware, topUsers);

module.exports = router;
