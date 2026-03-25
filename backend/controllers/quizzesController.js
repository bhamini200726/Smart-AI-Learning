// Quiz Controller
// Handles CRUD operations for Quizzes

const QuizResult = require('../models/QuizResult');

// Create Quiz Result
exports.submitQuizResult = async (req, res) => {
    try {
        const { topic, score, total, timeSpent, answers } = req.body;
        const userId = req.user.id;

        const result = await QuizResult.create({
            userId,
            topic,
            score,
            total,
            percentage: (score / total) * 100,
            timeSpent,
            answers
        });

        res.status(201).json({
            success: true,
            result
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get User's Quiz Results
exports.getQuizResults = async (req, res) => {
    try {
        const userId = req.user.id;
        const results = await QuizResult.find({ userId }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: results.length,
            results
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Quiz Statistics
exports.getQuizStatistics = async (req, res) => {
    try {
        const userId = req.user.id;
        const results = await QuizResult.find({ userId });

        if (results.length === 0) {
            return res.status(200).json({
                success: true,
                stats: { averageScore: 0, totalAttempts: 0 }
            });
        }

        const averageScore = results.reduce((acc, r) => acc + r.percentage, 0) / results.length;

        res.status(200).json({
            success: true,
            stats: {
                averageScore: Math.round(averageScore),
                totalAttempts: results.length,
                topicsCovered: [...new Set(results.map(r => r.topic))].length
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
