const express = require("express");
const { findScore } = require("../controllers/scoreController");
const router = express.Router();

router.post("/find-score", findScore);

module.exports = router;
