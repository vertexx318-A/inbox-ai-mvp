import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// GET /contacts/:id - Get contact/patient details
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Try to find patient by ID
    const patient = await prisma.patient.findUnique({
      where: { id },
    });

    if (!patient) {
      // Return mock data if not found
      return res.json({
        id,
        name: `Customer ${id.substring(0, 8)}`,
        phone: '+91 98765 43210',
        city: 'Guwahati',
        dealValue: '₹1,25,000',
        stage: 'Demo',
        assignedAgent: 'agent1',
        status: 'active',
        tags: ['Interested', 'Demo Scheduled'],
        notes: '',
        createdAt: new Date(),
      });
    }

    res.json({
      id: patient.id,
      name: patient.name,
      phone: patient.phone,
      city: patient.city || 'Guwahati',
      dealValue: patient.dealValue || '₹50,000',
      stage: patient.stage || 'New',
      assignedAgent: patient.assignedAgent || 'unassigned',
      status: 'active',
      tags: patient.tags || [],
      notes: patient.notes || '',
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
    const { name, phone, city, dealValue, stage, assignedAgent, tags, notes } = req.body;

    const updated = await prisma.patient.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(phone && { phone }),
        ...(city && { city }),
        ...(dealValue && { dealValue }),
        ...(stage && { stage }),
        ...(assignedAgent && { assignedAgent }),
        ...(tags && { tags }),
        ...(notes && { notes }),
      },
    });

    res.json(updated);
  } catch (error) {
    console.error('Error updating contact:', error);
    res.status(500).json({ error: 'Failed to update contact' });
  }
});

export default router;
