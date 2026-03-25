// Quizzes Routes
// Protected endpoints for quiz results

const express = require('express');
const router = express.Router();
const quizzesController = require('../controllers/quizzesController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate); // All routes below require authentication

router.post('/submit', quizzesController.submitQuizResult);
router.get('/', quizzesController.getQuizResults);
router.get('/stats', quizzesController.getQuizStatistics);

module.exports = router;
