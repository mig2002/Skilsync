const express = require("express");
const router = express.Router();

const upload = require("../middleware/Upload.middleware");
const { protect } = require("../middleware/auth.middleware");
const User = require("../models/User");

router.post("/upload", protect, upload.single("resume"), async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { resume: req.file.path },
      { new: true }
    );

    res.json({
      message: "Resume uploaded successfully",
      resume: user.resume,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
