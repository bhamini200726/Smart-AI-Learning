// Progress Model
// MongoDB Schema for User Progress tracking

const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    notesGenerated: {
        type: Number,
        default: 0
    },
    quizzesTaken: {
        type: Number,
        default: 0
    },
    averageScore: {
        type: Number,
        default: 0
    },
    overallCompletion: {
        type: Number,
        default: 0
    },
    history: [{
        date: Date,
        action: String, // 'note_generated' or 'quiz_completed'
        topic: String
    }],
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Progress', progressSchema);
