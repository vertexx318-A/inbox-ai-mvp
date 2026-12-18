import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// GET /conversations - List all patients as conversations
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.teamMemberId;

    // Get user's clinic
    const teamMember = await prisma.teamMember.findUnique({
      where: { id: userId },
      include: { clinic: true },
    });

    if (!teamMember) {
      return res.status(401).json({ error: 'User not found' });
    }

    // Get all patients for this clinic with their latest message
    const patients = await prisma.patient.findMany({
      where: { clinicId: teamMember.clinicId },
      include: {
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
      orderBy: { lastMessageAt: 'desc' },
    });

    const conversations = patients.map(patient => ({
      id: patient.id,
      name: patient.name,
      phone: patient.phone,
      city: 'Guwahati',
      dealValue: '₹50,000',
      stage: patient.stage,
      unread: 0,
      status: patient.status,
      messages: [],
      lastMessage: patient.messages[0],
      lastTime: patient.messages[0]
        ? new Date(patient.messages[0].createdAt).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          })
        : 'No messages',
      assignedAgent: patient.assignedAgent,
      tags: [],
    }));

    res.json(conversations);
  } catch (error) {
    console.error('Error fetching conversations:', error);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

// GET /conversations/:id - Get single patient conversation with all messages
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const patient = await prisma.patient.findUnique({
      where: { id },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!patient) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    const conversation = {
      id: patient.id,
      name: patient.name,
      phone: patient.phone,
      city: 'Guwahati',
      dealValue: '₹1,25,000',
      stage: patient.stage,
      assignedAgent: patient.assignedAgent,
      messages: patient.messages.map(m => ({
        id: m.id,
        sender: m.type === 'outgoing' ? 'agent' : 'customer',
        text: m.text,
        time: new Date(m.createdAt).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        status: 'sent',
      })),
    };

    res.json(conversation);
  } catch (error) {
    console.error('Error fetching conversation:', error);
    res.status(500).json({ error: 'Failed to fetch conversation' });
  }
});

// PATCH /conversations/:id - Update conversation (stage, assignee, notes, resolvedAt, etc)
router.patch('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { stage, assignedAgent, status, tags, notes, resolvedAt } = req.body;

    const patient = await prisma.patient.findUnique({
      where: { id },
    });

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    const updated = await prisma.patient.update({
      where: { id },
      data: {
        ...(stage && { stage }),
        ...(assignedAgent && { assignedAgent }),
        ...(status && { status }),
        ...(notes !== undefined && { notes: notes || null }),
        ...(resolvedAt && { resolvedAt }),
      },
    });

    res.json({
      id: updated.id,
      stage: updated.stage,
      assignedAgent: updated.assignedAgent,
      status: updated.status,
      notes: updated.notes,
      resolvedAt: updated.resolvedAt,
      tags: tags || [],
    });
  } catch (error) {
    console.error('Error updating conversation:', error);
    res.status(500).json({ error: 'Failed to update conversation' });
  }
});

// POST /conversations/:patientId/messages - Send a message
router.post('/:patientId/messages', authenticateToken, async (req, res) => {
  try {
    const { patientId } = req.params;
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Message text is required' });
    }

    const patient = await prisma.patient.findUnique({
      where: { id: patientId },
    });

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    const message = await prisma.message.create({
      data: {
        clinicId: patient.clinicId,
        patientId,
        type: 'outgoing',
        text: text.trim(),
      },
    });

    res.json({
      id: message.id,
      sender: 'agent',
      text: message.text,
      time: new Date(message.createdAt).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }),
      status: 'sent',
    });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

export default router;
