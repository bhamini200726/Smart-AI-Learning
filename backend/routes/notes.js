// Notes Routes
// Protected endpoints for CRUD notes operations

const express = require('express');
const router = express.Router();
const notesController = require('../controllers/notesController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate); // All routes below require authentication

router.post('/', notesController.createNote);
router.get('/', notesController.getNotes);
router.get('/:id', notesController.getNote);
router.delete('/:id', notesController.deleteNote);

module.exports = router;
