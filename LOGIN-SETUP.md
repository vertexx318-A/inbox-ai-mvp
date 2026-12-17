# Login Feature - Quick Setup Guide

## ✅ What's Included

**Backend (Node.js + Express):**
- ✅ Password hashing (bcryptjs)
- ✅ JWT token generation & verification
- ✅ Login endpoint (`POST /api/auth/login`)
- ✅ Protected routes middleware
- ✅ Team member registration

**Frontend (React):**
- ✅ Login form with error handling
- ✅ Token storage (localStorage)
- ✅ Auto-redirect to dashboard on login
- ✅ Protected routes with token verification
- ✅ Logout functionality

---

## 🚀 Setup (5 Minutes)

### Step 1: Update Backend Files

Replace these files in your `backend/` folder:

| Copy From | To |
|-----------|-----|
| `backend-index-updated.js` | `backend/src/index.js` |
| `backend-authService.js` | `backend/src/services/authService.js` |
| `backend-authMiddleware.js` | `backend/src/middleware/auth.js` |
| `backend-authRoutes.js` | `backend/src/routes/auth.js` |

Then run migrations:
```bash
cd backend
npm install  # Installs bcryptjs, jsonwebtoken
npx prisma migrate dev --name init
```

### Step 2: Create Test Data

Create a file `backend/prisma/seed.js`:

```javascript
import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/services/authService.js';

const prisma = new PrismaClient();

async function main() {
  // Create test clinic
  const clinic = await prisma.clinic.create({
    data: {
      name: "Dr. Sharma's Clinic",
      phone: '+919876543210',
      address: '123 Main St, Guwahati',
      whatsappPhone: '+919876543210',
      aiEnabled: true,
      appointmentAutoCapture: true,
    },
  });

  // Create test user
  const hashedPassword = await hashPassword('password123');
  const teamMember = await prisma.teamMember.create({
    data: {
      clinicId: clinic.id,
      email: 'demo@clinic.com',
      password: hashedPassword,
      name: 'Demo User',
      role: 'admin',
    },
  });

  console.log('✅ Seeded database');
  console.log('Test credentials:');
  console.log('  Email: demo@clinic.com');
  console.log('  Password: password123');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
```

Run the seed:
```bash
node prisma/seed.js
```

### Step 3: Update Frontend Files

Replace these files in your `frontend/` folder:

| Copy From | To |
|-----------|-----|
| `frontend-App-updated.js` | `frontend/src/App.js` |
| `frontend-LoginPage.js` | `frontend/src/pages/LoginPage.js` |
| `frontend-LoginPage.css` | `frontend/src/pages/LoginPage.css` |
| `frontend-api.js` | `frontend/src/services/api.js` |

### Step 4: Run Both Servers

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

---

## 🧪 Test Login

### In Your Browser (http://localhost:3000)

1. **See login page** - You should see the Inbox AI login form
2. **Login:**
   - Email: `demo@clinic.com`
   - Password: `password123`
3. **See dashboard** - After successful login, you see the main UI
4. **Click Logout** - Top right button, back to login page

### Via cURL (Test API)

```bash
# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@clinic.com","password":"password123"}'

# Response:
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "teamMember": {
    "id": "...",
    "name": "Demo User",
    "email": "demo@clinic.com",
    "clinic": {
      "id": "...",
      "name": "Dr. Sharma's Clinic"
    }
  }
}

# Use token to call protected route:
curl http://localhost:3001/api/messages \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIs..."
```

---

## 🔐 Security Checklist

- ✅ Passwords are hashed with bcryptjs (salt 10)
- ✅ JWT tokens expire after 7 days
- ✅ Tokens are validated on every protected request
- ✅ Tokens stored in localStorage (frontend)
- ✅ Auto-logout on token expiry (403 response)
- ✅ CORS enabled for frontend domain

**Next: Implement actual clinic/user management UI** (register, password reset, etc.)

---

## 📝 Common Issues & Fixes

### Issue: "Invalid email or password"
- Check database has test user: `npx prisma studio`
- Verify password is `password123` (case-sensitive)

### Issue: "ENOENT: no such file or directory, open '.env'"
- Run from `backend/` folder, not project root
- Check `.env` exists with `DATABASE_URL`

### Issue: "Cannot find module 'bcryptjs'"
- Run `npm install bcryptjs jsonwebtoken` in backend

### Issue: "Login button doesn't work"
- Check backend is running on 3001
- Check REACT_APP_API_URL=http://localhost:3001 in frontend/.env.local
- Open browser console for error details (F12)

---

## 🎯 Next: Wire Up Real Data

After login works, build these:

1. **Messages Screen** - Fetch from `/api/messages`
2. **Patients Screen** - Fetch from `/api/patients`
3. **Analytics Screen** - Fetch from `/api/analytics`
4. **Settings Screen** - POST to `/api/settings`

Each route is **already protected** - just call them with the token!

```javascript
// Example: Fetch messages in InboxPage component
import { messageAPI } from '../services/api';

const InboxPage = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    messageAPI.getMessages().then(res => setMessages(res.data.messages));
  }, []);

  return <div>{/* render messages */}</div>;
};
```

---

## ✨ You Now Have:

✅ Full authentication system
✅ Login/logout flow
✅ Protected API routes
✅ Token management
✅ Test credentials ready

**Next step?** Show this working login to a clinic during the demo! 🚀
