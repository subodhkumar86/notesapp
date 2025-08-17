const express = require('express');
const router = express.Router();
const Note = require('../models/note');

// Helper for validation
function validateNote(data) {
  if (!data.title || typeof data.title !== 'string' || !data.title.trim()) {
    return 'Title is required.';
  }
  if (!data.content || typeof data.content !== 'string' || !data.content.trim()) {
    return 'Content is required.';
  }
  return null;
}

// Create
router.post('/', async (req, res, next) => {
  try {
    const error = validateNote(req.body);
    if (error) return res.status(400).json({ error });
    const note = new Note(req.body);
    await note.save();
    res.status(201).json(note);
  } catch (err) {
    next(err);
  }
});

// Read all
router.get('/', async (req, res, next) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    next(err);
  }
});

// Read one
router.get('/:id', async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ error: 'Note not found' });
    res.json(note);
  } catch (err) {
    next(err);
  }
});

// Update
router.put('/:id', async (req, res, next) => {
  try {
    const error = validateNote(req.body);
    if (error) return res.status(400).json({ error });
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!note) return res.status(404).json({ error: 'Note not found' });
    res.json(note);
  } catch (err) {
    next(err);
  }
});

// Delete
router.delete('/:id', async (req, res, next) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ error: 'Note not found' });
    res.json({ message: 'Note deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;