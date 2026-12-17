# Inbox AI - Implementation Checklist

## ✅ What You Got (Boilerplate)

- **Backend**: Express.js server with Prisma ORM (PostgreSQL)
- **Frontend**: React SPA with routing (Screens 1-5 structure)
- **Database Schema**: 7 core tables (Clinic, TeamMember, Patient, Message, Appointment, etc.)
- **API Stubs**: 10+ endpoints ready for implementation
- **Environment Templates**: .env examples for quick setup

---

## 🚀 Immediate Next Steps (This Week)

### 1. **Setup Local Development**
- [ ] Install Node.js 18+
- [ ] Install PostgreSQL (or use docker-compose)
- [ ] Clone/copy this boilerplate to your machine
- [ ] Copy `backend/.env.example` → `backend/.env`
- [ ] Update DATABASE_URL with your PostgreSQL credentials
- [ ] `cd backend && npm install`
- [ ] `cd frontend && npm install`
- [ ] Run `npm run db:migrate` in backend (creates tables)
- [ ] Start backend: `npm run dev`
- [ ] Start frontend: `npm start`
- [ ] Visit http://localhost:3000 (see login page)

### 2. **Get API Credentials**
- [ ] **Twilio**: Create account, get WhatsApp Business sandbox
  - Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_NUMBER
- [ ] **Claude API**: Get API key from https://console.anthropic.com
  - Set CLAUDE_API_KEY
- [ ] **JWT Secret**: Generate one: `openssl rand -base64 32`
  - Set JWT_SECRET

### 3. **Quick Win: Wire Up Login**
Priority: Get authentication working so you can test the UI

**Backend** (`backend/src/`):
- [ ] Create `auth/jwt.js` - sign/verify tokens
- [ ] Update `routes/auth.js` - hash password, create JWT
- [ ] Add middleware `auth/verify.js` - protect routes

**Frontend** (`frontend/src/`):
- [ ] Create `services/api.js` - Axios instance with auth headers
- [ ] Update `App.js` - save JWT to localStorage, redirect on login

**Testing**: Login with dummy clinic email/password, see dashboard

---

## 📱 Core Features (Weeks 1-2, Build in Parallel with Demos)

### Week 1: Foundation
- [ ] **Authentication**: Login + JWT (priority: test UI)
- [ ] **Message Inbox**: Fetch messages from DB, display list
- [ ] **Patient Directory**: CRUD operations
- [ ] **Settings Form**: Save clinic config

### Week 2: AI Integration
- [ ] **WhatsApp Webhook**: Receive messages from Twilio
- [ ] **AI Suggestions**: Call Claude API, generate reply suggestions
- [ ] **Appointment Capture**: Extract appointment info from messages (Claude)
- [ ] **Reply Sending**: Send via Twilio, save to DB

### Week 3: Polish
- [ ] **Analytics Dashboard**: Aggregate stats (messages, suggestions, appointments)
- [ ] **UI Refinement**: Match wireframes (Screens 1-5)
- [ ] **Multi-language**: String extraction for Assamese/Hindi/Bengali

---

## 🔌 Integration Checklist

### Twilio WhatsApp
```javascript
// backend/src/integrations/whatsapp.js
export async function sendMessage(toPhone, text) {
  // Use Twilio SDK: client.messages.create(...)
}

export async function setupWebhook() {
  // POST /api/webhooks/whatsapp should:
  // 1. Extract: Body (message text), From (patient phone)
  // 2. Save message to DB
  // 3. Call generateAISuggestion()
  // 4. Return 200 to Twilio
}
```

### Claude API
```javascript
// backend/src/integrations/claude.js
export async function generateAISuggestion(messageText) {
  // Call Claude: "Given this patient message, suggest a professional response"
  // Return suggestion text
}

export async function extractAppointment(messageText) {
  // Call Claude: "Extract appointment date/time/notes from this message"
  // Return structured data
}
```

### Database Queries
```javascript
// backend/src/services/messageService.js
export async function getInbox(clinicId) {
  // SELECT * FROM messages WHERE clinicId = ? GROUP BY patientId
  // ORDER BY latest message timestamp
}

export async function saveMessage(clinicId, patientId, type, text, aiSuggestion) {
  // INSERT into messages table
}
```

---

## 🎨 Frontend Component Map

**Matching Wireframes to React Components:**

| Wireframe Screen | React Component | Location |
|-----------------|-----------------|----------|
| 1. Inbox (Main Dashboard) | `<InboxPage />` | `frontend/src/pages/InboxPage.js` |
| 2. Message Thread + AI Reply | `<MessageThread />` | `frontend/src/components/MessageThread.js` |
| 3. Patients Directory | `<PatientsPage />` | `frontend/src/pages/PatientsPage.js` |
| 4. Analytics Dashboard | `<AnalyticsPage />` | `frontend/src/pages/AnalyticsPage.js` |
| 5. Settings | `<SettingsPage />` | `frontend/src/pages/SettingsPage.js` |

---

## 📊 Database Schema Quick Reference

**Core Tables** (see `backend/prisma/schema.prisma`):

```
Clinic
├── id, name, phone, address, whatsappPhone
├── aiEnabled, appointmentAutoCapture
└── relations: TeamMember, Patient, Message, Appointment

Patient
├── id, clinicId, name, phone, email
├── lastMessageAt, lastVisitAt, status
└── relations: Message, Appointment

Message
├── id, clinicId, patientId, type (incoming|outgoing)
├── text, aiSuggestion, aiSuggestionUsed
└── externalId (Twilio MessageSid)

Appointment
├── id, clinicId, patientId
├── appointmentTime, notes, capturedFrom
└── confirmed
```

---

## 🧪 Testing Checklist

**Manual Testing During Demo Weeks:**

- [ ] Login with clinic email/password
- [ ] Send WhatsApp message → see in Inbox
- [ ] Click message → show AI suggestion
- [ ] Click "Send" → message goes to patient
- [ ] New appointment detected → appears in Appointments list
- [ ] Analytics dashboard shows recent activity
- [ ] Update clinic settings → persists on refresh

---

## 🎯 Success Criteria (End of Week 1)

✅ **Dev Environment Works**
- Backend runs on 3001 without errors
- Frontend runs on 3000 without errors
- Database migrations succeed

✅ **Boilerplate is Customized**
- API stubs have your clinic name/phone
- Database populated with sample data
- .env configured with real API keys

✅ **At Least One Feature Works End-to-End**
- E.g., Login → see dashboard → logout
- Or: Save clinic settings → reload page → settings persist

---

## 📝 Week 1 Demo Script

**What to show clinics during demos (use the working MVP):**

1. **Show the UI**: "This is your shared inbox - all WhatsApp messages in one place"
2. **Show AI suggestions**: "When a patient books an appointment, we auto-suggest a reply"
3. **Show appointment capture**: "We auto-detect and save appointment details"
4. **Show analytics**: "See how many messages, replies, appointments per week"

**Don't mention:** The backend is stubbed, some features incomplete — they just see the screens and flow!

---

## 🎁 Bonus: Quick AI Feature for Demo

Implement **fake AI suggestions** for the demo (don't need real Claude integration yet):

```javascript
// In MessageThread component
const fakeAISuggestion = `✓ Appointment confirmed tomorrow 3 PM. Arrive early.`;

// Show this in the AI Suggestion box during demo
```

This lets you demonstrate the UI without fully wiring Claude API.

---

## 📞 You're Now Ready To:

✅ Code in parallel with clinic demos (Weeks 2-3)
✅ Show real UI to clinic owners (builds confidence)
✅ Collect feedback while building (iterate fast)
✅ Have production-ready code when MUDRA approval comes (Jan 20)

**Start Week 1 by running:** `npm install` in both folders, then `npm run dev` in backend! 🚀
