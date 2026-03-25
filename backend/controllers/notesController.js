// Notes Controller
// Handles CRUD operations for Notes

const Note = require('../models/Note');

// Create Note
exports.createNote = async (req, res) => {
    try {
        const { topic, content, type, tags } = req.body;
        const userId = req.user.id;

        const note = await Note.create({ userId, topic, content, type, tags });

        res.status(201).json({
            success: true,
            note
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get User's Notes
exports.getNotes = async (req, res) => {
    try {
        const userId = req.user.id;
        const notes = await Note.find({ userId }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: notes.length,
            notes
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Single Note
exports.getNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        res.status(200).json({
            success: true,
            note
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Note
exports.deleteNote = async (req, res) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        res.status(200).json({
            success: true,
            message: 'Note deleted'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
