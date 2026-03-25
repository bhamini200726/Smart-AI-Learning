// Progress Routes
// Routes for user progress tracking

const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');

router.use(authenticate); // All routes below require authentication

// TODO: Add progress endpoints

module.exports = router;
