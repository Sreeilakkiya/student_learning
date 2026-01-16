const Assignment = require('../models/Assignment');
const Progress = require('../models/Progress');

exports.createAssignment = async (req, res) => {
  try {
    const { title, description, subject, dueDate } = req.body;

    if (!title || !description || !subject || !dueDate) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const assignment = new Assignment({
      title,
      description,
      subject,
      dueDate,
      createdBy: req.user.id,
    });

    await assignment.save();

    res.status(201).json({
      message: 'Assignment created successfully',
      assignment,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create assignment', error: err.message });
  }
};

exports.getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch assignments', error: err.message });
  }
};

exports.submitAssignment = async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const { fileUrl } = req.body;

    const assignment = await Assignment.findByIdAndUpdate(
      assignmentId,
      {
        $push: {
          submissions: {
            studentId: req.user.id,
            fileUrl,
            submittedAt: new Date(),
          },
        },
      },
      { new: true }
    );

    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    // Create progress record
    await Progress.create({
      studentId: req.user.id,
      assignmentId,
      subject: assignment.subject,
      status: 'submitted',
      submissionDate: new Date(),
    });

    res.json({ message: 'Assignment submitted successfully', assignment });
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit assignment', error: err.message });
  }
};

exports.gradeSubmission = async (req, res) => {
  try {
    const { assignmentId, studentId } = req.params;
    const { score, feedback } = req.body;

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    const submissionIndex = assignment.submissions.findIndex(
      (s) => s.studentId.toString() === studentId
    );

    if (submissionIndex === -1) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    assignment.submissions[submissionIndex].score = score;
    assignment.submissions[submissionIndex].feedback = feedback;

    await assignment.save();

    // Update progress
    await Progress.findOneAndUpdate(
      { studentId, assignmentId },
      { score, feedback, status: 'graded' }
    );

    res.json({ message: 'Submission graded successfully', assignment });
  } catch (err) {
    res.status(500).json({ message: 'Failed to grade submission', error: err.message });
  }
};
