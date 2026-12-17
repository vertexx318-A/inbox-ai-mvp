import express from 'express';
import cors from 'cors';
import 'express-async-errors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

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

// Auth Routes (placeholder)
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  // TODO: Implement login with JWT
  res.json({
    message: 'Login endpoint - implement authentication',
    email
  });
});

app.post('/api/auth/logout', (req, res) => {
  res.json({ message: 'Logout successful' });
});

// Message Routes (placeholder)
app.get('/api/messages', async (req, res) => {
  // TODO: Fetch messages from DB, group by patient
  res.json({ messages: [] });
});

app.post('/api/messages/reply', async (req, res) => {
  const { patientId, text } = req.body;

  // TODO: Send via Twilio, save to DB, generate AI suggestion
  res.json({
    message: 'Message sent',
    patientId,
    text
  });
});

// Patient Routes (placeholder)
app.get('/api/patients', async (req, res) => {
  // TODO: List all patients for this clinic
  res.json({ patients: [] });
});

app.get('/api/patients/:id', async (req, res) => {
  const { id } = req.params;

  // TODO: Get patient details + message history
  res.json({ patientId: id, messages: [] });
});

// Analytics Routes (placeholder)
app.get('/api/analytics', async (req, res) => {
  // TODO: Aggregate stats for dashboard
  res.json({
    messagesReceived: 0,
    aiRepliesSent: 0,
    appointmentsCaptured: 0,
    avgResponseTime: 0
  });
});

// Settings Routes (placeholder)
app.get('/api/settings', async (req, res) => {
  // TODO: Get clinic settings
  res.json({ settings: {} });
});

app.put('/api/settings', async (req, res) => {
  const { clinicName, address, phone } = req.body;

  // TODO: Update clinic settings
  res.json({ updated: true });
});

// WhatsApp Webhook (placeholder)
app.post('/api/webhooks/whatsapp', (req, res) => {
  const { Body, From, MessageSid } = req.body;

  // TODO: Process incoming WhatsApp message
  // 1. Extract patient phone + message text
  // 2. Generate AI suggestion using Claude
  // 3. Save to database
  // 4. Return 200 OK to Twilio

  res.status(200).send('Message received');
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Inbox AI server running on port ${PORT}`);
  console.log(`🌐 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});
