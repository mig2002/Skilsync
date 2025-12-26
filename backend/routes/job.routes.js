const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");
const {
  createJob,
  getAllJobs,
  getMyJobs,
  updateJob,
  deleteJob,
} = require("../controllers/job.controller");

router.post("/", protect, authorize("recruiter"), createJob);
router.get("/", getAllJobs);
router.get("/my", protect, authorize("recruiter"), getMyJobs);
router.put("/:id", protect, authorize("recruiter"), updateJob);
router.delete("/:id", protect, authorize("recruiter"), deleteJob);

module.exports = router;
