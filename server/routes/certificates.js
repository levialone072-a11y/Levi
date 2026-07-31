const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken } = require('../middleware/auth');

// GET /api/certificates (Public)
router.get('/', async (req, res) => {
  try {
    const certs = await db.query('SELECT * FROM certificates ORDER BY issue_date DESC, id DESC');
    res.json(certs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch certificates.' });
  }
});

// GET /api/certificates/:id (Public)
router.get('/:id', async (req, res) => {
  try {
    const cert = await db.getOne('SELECT * FROM certificates WHERE id = ?', [req.params.id]);
    if (!cert) {
      return res.status(404).json({ error: 'Certificate not found.' });
    }
    res.json(cert);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch certificate.' });
  }
});

// POST /api/certificates (Admin Protected)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, issuer, issue_date, credential_id, credential_url, image_url, description, category } = req.body;

    if (!title || !issuer || !issue_date || !image_url) {
      return res.status(400).json({ error: 'Title, issuer, issue date, and image/document URL are required.' });
    }

    const result = await db.runCmd(
      `INSERT INTO certificates (title, issuer, issue_date, credential_id, credential_url, image_url, description, category) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        issuer,
        issue_date,
        credential_id || '',
        credential_url || '',
        image_url,
        description || '',
        category || 'General'
      ]
    );

    const newCert = await db.getOne('SELECT * FROM certificates WHERE id = ?', [result.id]);
    res.status(201).json({ message: 'Certificate created successfully.', certificate: newCert });
  } catch (err) {
    console.error('Error creating certificate:', err);
    res.status(500).json({ error: 'Failed to create certificate.' });
  }
});

// PUT /api/certificates/:id (Admin Protected)
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { title, issuer, issue_date, credential_id, credential_url, image_url, description, category } = req.body;
    const certId = req.params.id;

    const existing = await db.getOne('SELECT * FROM certificates WHERE id = ?', [certId]);
    if (!existing) {
      return res.status(404).json({ error: 'Certificate not found.' });
    }

    await db.runCmd(
      `UPDATE certificates SET 
        title = ?,
        issuer = ?,
        issue_date = ?,
        credential_id = ?,
        credential_url = ?,
        image_url = ?,
        description = ?,
        category = ?
       WHERE id = ?`,
      [
        title || existing.title,
        issuer || existing.issuer,
        issue_date || existing.issue_date,
        credential_id !== undefined ? credential_id : existing.credential_id,
        credential_url !== undefined ? credential_url : existing.credential_url,
        image_url || existing.image_url,
        description !== undefined ? description : existing.description,
        category || existing.category,
        certId
      ]
    );

    const updated = await db.getOne('SELECT * FROM certificates WHERE id = ?', [certId]);
    res.json({ message: 'Certificate updated successfully.', certificate: updated });
  } catch (err) {
    console.error('Error updating certificate:', err);
    res.status(500).json({ error: 'Failed to update certificate.' });
  }
});

// DELETE /api/certificates/:id (Admin Protected)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const certId = req.params.id;
    const existing = await db.getOne('SELECT * FROM certificates WHERE id = ?', [certId]);
    if (!existing) {
      return res.status(404).json({ error: 'Certificate not found.' });
    }

    await db.runCmd('DELETE FROM certificates WHERE id = ?', [certId]);
    res.json({ message: 'Certificate deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete certificate.' });
  }
});

module.exports = router;
