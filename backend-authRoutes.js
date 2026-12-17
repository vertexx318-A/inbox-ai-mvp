// backend/src/routes/auth.js
import express from 'express';
import { login, createTeamMember } from '../services/authService.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const result = await login(email, password);
    res.json(result);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
});

// POST /api/auth/register (create new team member)
// Protected: only admins can create new team members
router.post('/register', authenticateToken, async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const { clinicId } = req;

    if (!email || !password || !name) {
      return res
        .status(400)
        .json({ error: 'Email, password, and name required' });
    }

    const teamMember = await createTeamMember(
      clinicId,
      email,
      password,
      name,
      'staff'
    );

    res.status(201).json({
      id: teamMember.id,
      email: teamMember.email,
      name: teamMember.name,
      role: teamMember.role,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/auth/me (get current user)
router.get('/me', authenticateToken, async (req, res) => {
  res.json({
    teamMemberId: req.teamMemberId,
    clinicId: req.clinicId,
  });
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  // Client-side: delete localStorage token
  res.json({ message: 'Logged out successfully' });
});

export default router;
