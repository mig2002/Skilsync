const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");

router.get("/recruiter", protect, authorize("recruiter"), (req, res) => {
  res.json({ message: "Recruiter access granted" });
});

module.exports = router;
