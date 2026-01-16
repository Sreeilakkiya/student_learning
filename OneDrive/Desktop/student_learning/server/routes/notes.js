const express = require('express');
const noteController = require('../controllers/noteController');
const { authenticateToken, authorize } = require('../middleware/auth');

const router = express.Router();

router.post(
  '/',
  authenticateToken,
  authorize(['teacher', 'admin']),
  noteController.createNote
);

router.get('/', authenticateToken, noteController.getNotes);

router.get(
  '/teacher/my-notes',
  authenticateToken,
  authorize(['teacher', 'admin']),
  noteController.getNotesByTeacher
);

router.patch(
  '/:noteId',
  authenticateToken,
  authorize(['teacher', 'admin']),
  noteController.updateNote
);

router.delete(
  '/:noteId',
  authenticateToken,
  authorize(['teacher', 'admin']),
  noteController.deleteNote
);

module.exports = router;
