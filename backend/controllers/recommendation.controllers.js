const Job = require("../models/Job");
const User = require("../models/User");

exports.getRecommendedJobs = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const jobs = await Job.find({ status: "open" });

    const recommendations = jobs.map((job) => {
      let score = 0;

      // Skill matching
      const matchedSkills = job.skillsRequired.filter((skill) =>
        user.skills.includes(skill)
      );

      score += matchedSkills.length * 10;

      // Experience match (simple heuristic)
      if (
        user.experience &&
        job.experienceRequired &&
        user.experience.includes(job.experienceRequired)
      ) {
        score += 5;
      }

      return {
        job,
        matchScore: score,
        matchedSkills,
      };
    });

    // Sort by relevance
    recommendations.sort((a, b) => b.matchScore - a.matchScore);

    res.json(recommendations);
  } catch (error) {
    console.error("RECOMMENDATION ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};
