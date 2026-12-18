import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// GET /contacts/:id - Get contact/patient details
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const patient = await prisma.patient.findUnique({
      where: { id },
    });

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    res.json({
      id: patient.id,
      name: patient.name,
      phone: patient.phone,
      city: 'Guwahati',
      dealValue: '₹1,25,000',
      stage: 'Demo',
      assignedAgent: 'agent1',
      status: patient.status,
      tags: ['Interested', 'Demo Scheduled'],
      notes: '',
      createdAt: patient.createdAt,
    });
  } catch (error) {
    console.error('Error fetching contact:', error);
    res.status(500).json({ error: 'Failed to fetch contact' });
  }
});

// PATCH /contacts/:id - Update contact info
router.patch('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, email, status } = req.body;

    const updated = await prisma.patient.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(phone && { phone }),
        ...(email && { email }),
        ...(status && { status }),
      },
    });

    res.json(updated);
  } catch (error) {
    console.error('Error updating contact:', error);
    res.status(500).json({ error: 'Failed to update contact' });
  }
});

export default router;
