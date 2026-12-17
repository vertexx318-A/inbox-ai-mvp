// backend/src/index.js (UPDATED - with auth routes)
import express from 'express';
import cors from 'cors';
import 'express-async-errors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import authRoutes from './routes/auth.js';
import { authenticateToken } from './middleware/auth.js';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ===== AUTH ROUTES =====
app.use('/api/auth', authRoutes);

// ===== PROTECTED ROUTES (require authentication) =====

// Message Routes
app.get('/api/messages', authenticateToken, async (req, res) => {
  // TODO: Fetch messages for this clinic
  res.json({ messages: [] });
});

app.post('/api/messages/reply', authenticateToken, async (req, res) => {
  const { patientId, text } = req.body;
  res.json({ message: 'Message sent', patientId, text });
});

// Patient Routes
app.get('/api/patients', authenticateToken, async (req, res) => {
  res.json({ patients: [] });
});

app.get('/api/patients/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  res.json({ patientId: id, messages: [] });
});

// Analytics Routes
app.get('/api/analytics', authenticateToken, async (req, res) => {
  res.json({
    messagesReceived: 0,
    aiRepliesSent: 0,
    appointmentsCaptured: 0,
    avgResponseTime: 0,
  });
});

// Settings Routes
app.get('/api/settings', authenticateToken, async (req, res) => {
  res.json({ settings: {} });
});

app.put('/api/settings', authenticateToken, async (req, res) => {
  const { clinicName, address, phone } = req.body;
  res.json({ updated: true });
});

// WhatsApp Webhook (public)
app.post('/api/webhooks/whatsapp', (req, res) => {
  const { Body, From, MessageSid } = req.body;
  res.status(200).send('Message received');
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Inbox AI server running on port ${PORT}`);
  console.log(`🌐 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log(`📝 Test login: POST /api/auth/login`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
