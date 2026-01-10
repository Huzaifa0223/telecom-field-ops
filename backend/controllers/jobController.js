const Job = require('../models/Job');

// @desc    Create a new Job/Site
// @route   POST /api/jobs
const createJob = async (req, res) => {
  try {
    const { siteId, poAmount, region, projectName } = req.body;

    const job = await Job.create({
      siteId,
      poAmount,
      region,
      projectName
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all Jobs with calculated Profit
// @route   GET /api/jobs
const getJobs = async (req, res) => {
  try {
    // "populate" is the magic command that grabs all expenses linked to this site
    const jobs = await Job.find().populate('expenses');
    res.status(200).json(jobs);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { createJob, getJobs };