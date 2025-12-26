const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/auth.middleware");
const {
  getRecommendedJobs,
} = require("../controllers/recommendation.controllers");

router.get("/", protect, getRecommendedJobs);

module.exports = router;
