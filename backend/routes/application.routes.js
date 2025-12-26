const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");
const {
  applyJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus,
} = require("../controllers/application.controller");

// User applies
router.post("/apply/:jobId", protect, authorize("user"), applyJob);

// User views own applications
router.get("/my", protect, authorize("user"), getMyApplications);

// Recruiter views applicants
router.get(
  "/job/:jobId",
  protect,
  authorize("recruiter"),
  getJobApplicants
);

// Recruiter updates status
router.put(
  "/:id/status",
  protect,
  authorize("recruiter"),
  updateApplicationStatus
);

module.exports = router;
