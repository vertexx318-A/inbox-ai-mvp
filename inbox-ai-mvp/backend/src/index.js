import express from 'express';
import cors from 'cors';
import 'express-async-errors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import authRoutes from './routes/auth.js';
import conversationRoutes from './routes/conversations.js';
import contactRoutes from './routes/contacts.js';
import { authenticateToken } from './middleware/auth.js';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/conversations', conversationRoutes);
app.use('/api/contacts', contactRoutes);

app.get('/api/messages', authenticateToken, async (req, res) => {
  res.json({ messages: [] });
});

app.post('/api/messages/reply', authenticateToken, async (req, res) => {
  const { patientId, text } = req.body;
  res.json({ message: 'Message sent', patientId, text });
});

app.get('/api/patients', authenticateToken, async (req, res) => {
  res.json({ patients: [] });
});

app.get('/api/patients/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;
  res.json({ patientId: id, messages: [] });
});

app.get('/api/analytics', authenticateToken, async (req, res) => {
  res.json({
    messagesReceived: 0,
    aiRepliesSent: 0,
    appointmentsCaptured: 0,
    avgResponseTime: 0,
  });
});

app.get('/api/settings', authenticateToken, async (req, res) => {
  res.json({ settings: {} });
});

app.put('/api/settings', authenticateToken, async (req, res) => {
  res.json({ updated: true });
});

app.post('/api/webhooks/whatsapp', (req, res) => {
  res.status(200).send('Message received');
});

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

app.listen(PORT, () => {
  console.log(`✅ Inbox AI server running on port ${PORT}`);
  console.log(`🌐 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log(`📝 Test login: POST /api/auth/login`);
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
