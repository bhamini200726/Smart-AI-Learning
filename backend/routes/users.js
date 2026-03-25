// Users Routes
// Routes for user profile management

const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');

router.use(authenticate); // All routes below require authentication

// TODO: Add user profile, update profile endpoints

module.exports = router;
