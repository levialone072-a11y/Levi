const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken } = require('../middleware/auth');

// GET /api/settings (Public - for rendering portfolio content)
router.get('/', async (req, res) => {
  try {
    const settings = await db.getOne('SELECT * FROM settings WHERE id = 1');
    const skills = await db.query('SELECT * FROM skills ORDER BY display_order ASC, id ASC');
    const experience = await db.query('SELECT * FROM experience ORDER BY display_order ASC, id DESC');
    const education = await db.query('SELECT * FROM education ORDER BY id DESC');

    res.json({
      settings: settings || {},
      skills: skills || [],
      experience: experience || [],
      education: education || []
    });
  } catch (err) {
    console.error('Error fetching settings:', err);
    res.status(500).json({ error: 'Failed to retrieve site configuration.' });
  }
});

// PUT /api/settings (Admin Protected - update main site settings)
router.put('/', authenticateToken, async (req, res) => {
  try {
    const {
      full_name,
      professional_title,
      hero_intro,
      about_bio,
      cv_url,
      profile_image_url,
      email,
      phone,
      location,
      github_url,
      linkedin_url,
      twitter_url
    } = req.body;

    await db.runCmd(
      `UPDATE settings SET 
        full_name = ?,
        professional_title = ?,
        hero_intro = ?,
        about_bio = ?,
        cv_url = ?,
        profile_image_url = ?,
        email = ?,
        phone = ?,
        location = ?,
        github_url = ?,
        linkedin_url = ?,
        twitter_url = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = 1`,
      [
        full_name,
        professional_title,
        hero_intro,
        about_bio,
        cv_url || '',
        profile_image_url || '',
        email,
        phone || '',
        location || '',
        github_url || '',
        linkedin_url || '',
        twitter_url || ''
      ]
    );

    const updatedSettings = await db.getOne('SELECT * FROM settings WHERE id = 1');
    res.json({ message: 'Site settings updated successfully.', settings: updatedSettings });
  } catch (err) {
    console.error('Error updating settings:', err);
    res.status(500).json({ error: 'Failed to update settings.' });
  }
});

// POST /api/settings/skills (Admin Protected - Add Skill)
router.post('/skills', authenticateToken, async (req, res) => {
  try {
    const { name, category, proficiency } = req.body;
    if (!name || !category) {
      return res.status(400).json({ error: 'Skill name and category are required.' });
    }
    const result = await db.runCmd(
      'INSERT INTO skills (name, category, proficiency) VALUES (?, ?, ?)',
      [name, category, proficiency || 90]
    );
    res.status(201).json({ message: 'Skill added', id: result.id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add skill.' });
  }
});

// DELETE /api/settings/skills/:id (Admin Protected - Delete Skill)
router.delete('/skills/:id', authenticateToken, async (req, res) => {
  try {
    await db.runCmd('DELETE FROM skills WHERE id = ?', [req.params.id]);
    res.json({ message: 'Skill deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete skill.' });
  }
});

// POST /api/settings/experience (Admin Protected - Add Experience)
router.post('/experience', authenticateToken, async (req, res) => {
  try {
    const { title, company, period, description } = req.body;
    if (!title || !company) {
      return res.status(400).json({ error: 'Title and company are required.' });
    }
    const result = await db.runCmd(
      'INSERT INTO experience (title, company, period, description) VALUES (?, ?, ?, ?)',
      [title, company, period || '', description || '']
    );
    res.status(201).json({ message: 'Experience added', id: result.id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add experience.' });
  }
});

// DELETE /api/settings/experience/:id (Admin Protected - Delete Experience)
router.delete('/experience/:id', authenticateToken, async (req, res) => {
  try {
    await db.runCmd('DELETE FROM experience WHERE id = ?', [req.params.id]);
    res.json({ message: 'Experience deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete experience.' });
  }
});

module.exports = router;
