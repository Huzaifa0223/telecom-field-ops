const express = require('express');
const router = express.Router();
const { createJob, getJobs } = require('../controllers/jobController');

// Define the routes
router.post('/', createJob);
router.get('/', getJobs);

// --- THIS LINE IS REQUIRED ---
module.exports = router;