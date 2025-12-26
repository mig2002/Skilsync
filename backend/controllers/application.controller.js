const Application = require("../models/Application");
const Job = require("../models/Job");

// Apply for job
exports.applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job || job.status !== "open") {
      return res.status(404).json({ message: "Job not available" });
    }

    const application = await Application.create({
      job: job._id,
      applicant: req.user.id,
      recruiter: job.recruiter,
    });

    res.status(201).json({
      message: "Applied successfully",
      application,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "You already applied for this job",
      });
    }

    console.error("APPLY JOB ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// User’s applications
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      applicant: req.user.id,
    }).populate("job");

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Recruiter views applicants
exports.getJobApplicants = async (req, res) => {
  try {
    const applications = await Application.find({
      job: req.params.jobId,
      recruiter: req.user.id,
    }).populate("applicant", "name email resume skills");

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update application status
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findOneAndUpdate(
      {
        _id: req.params.id,
        recruiter: req.user.id,
      },
      { status },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
