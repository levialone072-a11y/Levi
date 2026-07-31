const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken } = require('../middleware/auth');

// POST /api/messages (Public Contact Form Submission)
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All contact fields (name, email, subject, message) are required.' });
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const result = await db.runCmd(
      `INSERT INTO messages (name, email, subject, message, is_read) VALUES (?, ?, ?, ?, 0)`,
      [name.trim(), email.trim().toLowerCase(), subject.trim(), message.trim()]
    );

    res.status(201).json({
      message: 'Thank you! Your message has been sent successfully.',
      id: result.id
    });
  } catch (err) {
    console.error('Contact form submission error:', err);
    res.status(500).json({ error: 'Failed to send message. Please try again later.' });
  }
});

// GET /api/messages (Admin Protected - List all submitted messages)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const messages = await db.query('SELECT * FROM messages ORDER BY created_at DESC');
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve messages.' });
  }
});

// PATCH /api/messages/:id/read (Admin Protected - Toggle read state)
router.patch('/:id/read', authenticateToken, async (req, res) => {
  try {
    const msgId = req.params.id;
    const { is_read } = req.body;

    const existing = await db.getOne('SELECT * FROM messages WHERE id = ?', [msgId]);
    if (!existing) {
      return res.status(404).json({ error: 'Message not found.' });
    }

    const readState = is_read !== undefined ? (is_read ? 1 : 0) : (existing.is_read ? 0 : 1);
    await db.runCmd('UPDATE messages SET is_read = ? WHERE id = ?', [readState, msgId]);

    res.json({ message: 'Message state updated.', id: msgId, is_read: readState });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update message.' });
  }
});

// DELETE /api/messages/:id (Admin Protected - Delete message)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const msgId = req.params.id;
    const existing = await db.getOne('SELECT * FROM messages WHERE id = ?', [msgId]);
    if (!existing) {
      return res.status(404).json({ error: 'Message not found.' });
    }

    await db.runCmd('DELETE FROM messages WHERE id = ?', [msgId]);
    res.json({ message: 'Message deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete message.' });
  }
});

module.exports = router;
