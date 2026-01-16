const Note = require('../models/Note');

exports.createNote = async (req, res) => {
  try {
    const { title, content, subject, visibility } = req.body;

    if (!title || !content || !subject) {
      return res
        .status(400)
        .json({ message: 'Title, content, and subject are required' });
    }

    const note = new Note({
      title,
      content,
      subject,
      createdBy: req.user.id,
      visibility: visibility || 'public',
    });

    await note.save();
    await note.populate('createdBy', 'name email');

    res.status(201).json({
      message: 'Note created successfully',
      note,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create note', error: err.message });
  }
};

exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ visibility: 'public' })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch notes', error: err.message });
  }
};

exports.getNotesByTeacher = async (req, res) => {
  try {
    const notes = await Note.find({ createdBy: req.user.id })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch notes', error: err.message });
  }
};

exports.updateNote = async (req, res) => {
  try {
    const { noteId } = req.params;
    const { title, content, subject, visibility } = req.body;

    const note = await Note.findById(noteId);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (note.createdBy.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: 'You can only update your own notes' });
    }

    note.title = title || note.title;
    note.content = content || note.content;
    note.subject = subject || note.subject;
    note.visibility = visibility || note.visibility;

    await note.save();

    res.json({ message: 'Note updated successfully', note });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update note', error: err.message });
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const { noteId } = req.params;

    const note = await Note.findById(noteId);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (note.createdBy.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: 'You can only delete your own notes' });
    }

    await Note.findByIdAndDelete(noteId);

    res.json({ message: 'Note deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete note', error: err.message });
  }
};
