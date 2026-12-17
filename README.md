# Inbox AI - MVP Starter Kit

**WhatsApp Business Shared Inbox for Guwahati Clinics**

Quick setup guide to get coding immediately.

## 📋 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

### Install & Run

```bash
# 1. Install backend dependencies
cd backend
npm install

# 2. Setup database
# Edit .env with your PostgreSQL credentials, then run:
npx prisma migrate dev --name init

# 3. Start backend (port 3001)
npm run dev

# 4. In another terminal, install frontend
cd ../frontend
npm install

# 5. Start frontend (port 3000)
npm start
```

Backend will be at `http://localhost:3001`
Frontend will be at `http://localhost:3000`

## 📁 Project Structure

```
inbox-ai-mvp/
├── backend/              # Node.js/Express API
│   ├── src/
│   │   ├── routes/       # API endpoints
│   │   ├── models/       # Database models (Prisma)
│   │   ├── services/     # Business logic
│   │   ├── middleware/   # Auth, error handling
│   │   ├── integrations/ # WhatsApp, Claude API
│   │   └── index.js      # Server entry
│   ├── .env.example
│   ├── package.json
│   └── prisma/           # DB schema
├── frontend/             # React SPA
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page views
│   │   ├── services/     # API client
│   │   └── App.js
│   └── package.json
└── README.md
```

## 🔑 Environment Setup

### Backend (.env)

```env
# Server
PORT=3001
NODE_ENV=development

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/inbox_ai"

# WhatsApp Business API (Twilio)
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+91xxxxxxxxxx

# Claude API (AI Suggestions)
CLAUDE_API_KEY=your_claude_key
CLAUDE_MODEL=claude-opus-5-5

# JWT
JWT_SECRET=your_jwt_secret_key_here
```

### Frontend (.env.local)

```env
REACT_APP_API_URL=http://localhost:3001
```

## 🗄️ Database Schema

**Core Tables:**
- `clinics` - Clinic profiles
- `team_members` - Staff accounts
- `patients` - Patient contacts
- `messages` - WhatsApp message history
- `appointments` - Captured appointments
- `ai_suggestions` - AI reply suggestions
- `analytics_events` - Activity tracking

Run migrations with:
```bash
cd backend
npx prisma migrate dev
```

## 🔌 Key Integrations

### WhatsApp API (Twilio)
- Incoming message webhook
- Message sending
- Status callbacks

**File:** `backend/src/integrations/whatsapp.js`

### Claude AI
- Reply suggestions
- Appointment extraction
- Intent classification

**File:** `backend/src/integrations/claude.js`

### Database (Prisma ORM)
- Automatic migrations
- Type-safe queries
- Schema versioning

**File:** `backend/prisma/schema.prisma`

## 📡 API Endpoints (Core)

```
POST   /api/auth/login              - Clinic login
GET    /api/messages                 - Fetch inbox
POST   /api/messages/reply           - Send reply
GET    /api/patients                 - List patients
GET    /api/appointments             - List appointments
GET    /api/analytics                - Get dashboard stats
POST   /api/settings                 - Update clinic settings
```

## 🎨 Frontend Views

**Screens 1-5 (from wireframes):**

1. **Inbox** - Main dashboard with message list
2. **Message Thread** - Conversation + AI suggestion box
3. **Patients** - Searchable patient directory
4. **Analytics** - Activity dashboard with stats
5. **Settings** - Clinic config & WhatsApp setup

## 🚀 Next Steps

1. **Week 1:** Set up local dev environment (you're here!)
2. **Week 2-3:** Code core features while doing clinic demos
3. **Week 4:** Polish + prepare for MUDRA submission with LOIs

## 📚 Tech Stack

| Layer | Stack |
|-------|-------|
| Backend | Node.js, Express, Prisma |
| Frontend | React 18, Axios |
| Database | PostgreSQL |
| Auth | JWT |
| AI | Claude API (Anthropic) |
| Messaging | Twilio WhatsApp Business API |

---

**Ready to code?** Run `npm install` in both backend and frontend folders, then start building! 🚀
