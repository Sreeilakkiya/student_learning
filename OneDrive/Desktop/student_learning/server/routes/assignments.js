const express = require('express');
const assignmentController = require('../controllers/assignmentController');
const { authenticateToken, authorize } = require('../middleware/auth');

const router = express.Router();

router.post(
  '/',
  authenticateToken,
  authorize(['teacher', 'admin']),
  assignmentController.createAssignment
);

router.get('/', authenticateToken, assignmentController.getAssignments);

router.post(
  '/:assignmentId/submit',
  authenticateToken,
  authorize(['student']),
  assignmentController.submitAssignment
);

router.post(
  '/:assignmentId/submissions/:studentId/grade',
  authenticateToken,
  authorize(['teacher', 'admin']),
  assignmentController.gradeSubmission
);

module.exports = router;
