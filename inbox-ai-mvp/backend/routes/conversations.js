import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// GET /conversations - List all conversations with pagination
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 20, filter = 'all' } = req.query;
    const skip = (page - 1) * limit;

    let where = {};

    // Filter by status
    if (filter === 'unread') {
      where.unread = { gt: 0 };
    } else if (filter === 'resolved') {
      where.status = 'resolved';
    }

    const conversations = await prisma.message.findMany({
      where,
      select: {
        id: true,
        conversationId: true,
        sender: true,
        text: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
      take: parseInt(limit),
      skip,
    });

    // Group by conversation and get latest message
    const grouped = {};
    conversations.forEach(msg => {
      if (!grouped[msg.conversationId]) {
        grouped[msg.conversationId] = {
          id: msg.conversationId,
          messages: [],
          lastMessage: msg,
          lastTime: new Date(msg.createdAt).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }),
        };
      }
      grouped[msg.conversationId].messages.push(msg);
    });

    // Enrich with contact info
    const result = await Promise.all(
      Object.values(grouped).map(async (group) => {
        // Get the first contact record for this conversation
        const contact = await prisma.patient.findFirst({
          where: {
            // Assuming patient records are linked to conversations
            // This may need adjustment based on your schema
          },
        });

        return {
          id: group.id,
          name: contact?.name || `Customer ${group.id.substring(0, 8)}`,
          phone: contact?.phone || '+1 (555) 000-0000',
          city: contact?.city || 'Guwahati',
          dealValue: contact?.dealValue || '₹50,000',
          stage: contact?.stage || 'New',
          unread: 0,
          status: 'active',
          messages: group.messages.map(m => ({
            id: m.id,
            sender: m.sender,
            text: m.text,
            time: new Date(m.createdAt).toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true
            }),
          })),
          assignedAgent: contact?.assignedAgent || 'unassigned',
          tags: contact?.tags || [],
        };
      })
    );

    res.json(result);
  } catch (error) {
    console.error('Error fetching conversations:', error);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

// GET /conversations/:id - Get single conversation with all messages
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const messages = await prisma.message.findMany({
      where: { conversationId: id },
      orderBy: { createdAt: 'asc' },
    });

    if (!messages.length) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    // Mock contact data - replace with actual lookup
    const conversation = {
      id,
      name: `Customer ${id.substring(0, 8)}`,
      phone: '+91 98765 43210',
      city: 'Guwahati',
      dealValue: '₹1,25,000',
      stage: 'Demo',
      assignedAgent: 'agent1',
      messages: messages.map(m => ({
        id: m.id,
        sender: m.sender, // 'customer', 'agent', 'ai'
        text: m.text,
        time: new Date(m.createdAt).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        status: m.status || 'sent',
      })),
    };

    res.json(conversation);
  } catch (error) {
    console.error('Error fetching conversation:', error);
    res.status(500).json({ error: 'Failed to fetch conversation' });
  }
});

// PATCH /conversations/:id - Update conversation (stage, assignee, etc)
router.patch('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { stage, assignedAgent, status, tags } = req.body;

    // Mock update - in production, update your database
    const updated = {
      id,
      stage: stage || 'Demo',
      assignedAgent: assignedAgent || 'unassigned',
      status: status || 'active',
      tags: tags || [],
    };

    res.json(updated);
  } catch (error) {
    console.error('Error updating conversation:', error);
    res.status(500).json({ error: 'Failed to update conversation' });
  }
});

// POST /messages - Send a message
router.post('/:conversationId/messages', authenticateToken, async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { text, sender = 'agent' } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Message text is required' });
    }

    const message = await prisma.message.create({
      data: {
        conversationId,
        sender,
        text: text.trim(),
        status: 'sent',
      },
    });

    res.json({
      id: message.id,
      sender: message.sender,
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
