# Inbox AI MVP Build Phases
## Extract from Demo Mockup → React Components

### Phase 1: Core MVP (This Week)
**What to build first** — Get 1 beta customer using it.

#### Component 1: InboxList.jsx
```
├─ Conversation list from your database
├─ Filters: All, Unread, Resolved, Assigned
├─ Search: By name, phone, tags
├─ Show: Customer name, last message, stage, agent, unread badge
└─ Click to select a chat
```

**Backend API needed:**
```
GET /api/conversations → List all chats
GET /api/conversations/:id → Full thread
GET /api/contacts/:id → Customer CRM data
```

#### Component 2: ChatWindow.jsx  
```
├─ Read-only message display (for now)
├─ Messages from Customer (blue), Agent (green), AI (purple)
├─ Show sender, text, timestamp
└─ Scroll to latest
```

#### Component 3: CrmCard.jsx (Right sidebar)
```
├─ Customer name, phone, city
├─ Deal value, stage (New/Qualified/Won)
├─ Assigned agent, status
└─ Tags/Labels display
```

#### Component 4: Dashboard.jsx (Layout)
```
├─ Sidebar: InboxList (1/3 width)
├─ Center: ChatWindow (1/2 width)
├─ Right: CrmCard (1/4 width)
└─ Responsive stacking on mobile
```

**Timeline:** 1 day to wire up  
**Test with:** 1 customer, 5+ messages  

---

### Phase 2: Team Features (Days 2-3)
Add agent workflows.

#### Add to CrmCard:
- **Assign Agent** dropdown
  ```jsx
  <select onChange={e => assignChat(chatId, e.target.value)}>
    <option>Unassigned</option>
    {agents.map(a => <option>{a.name}</option>)}
  </select>
  ```

- **Pipeline Stage** dropdown  
  - New → Qualified → Demo → Won
  - POST `/api/conversations/:id` to update

- **Internal Notes**  
  - Textarea for team notes (not sent to customer)
  - POST `/api/notes` to save

- **AI Toggle**  
  - Button: "AI is handling" vs "Take over from AI"
  - Shows who is replying (AI or Human)

- **Resolve Button**  
  - Mark chat as resolved/reopened

- **Tag System**  
  - Add/remove tags (Campaign Reply, VIP, etc.)

---

### Phase 3: Message Composer (Day 4)
Let agents reply.

#### Composer.jsx
```
├─ Textarea for message input
├─ Buttons:
│  ├─ Send (POST /api/messages)
│  ├─ AI Draft (calls Claude API)
│  └─ Template (pick from saved templates)
├─ Show "sending..." state
└─ Optimistic UI update (show message immediately)
```

**Backend needed:**
```
POST /api/messages
  body: { conversationId, text, sender: 'agent' }
  → Sends via WhatsApp API (Twilio)
  → Saves to database
  → Returns message object
```

---

### Phase 4: AI Features (Day 5+)
Power user features.

#### AI Draft Button
```jsx
onClick={() => {
  const draft = await callClaudeAPI(chatContext);
  setComposerText(draft);
  showToast("AI draft ready");
}}
```

#### AI Agent Toggle  
```
When enabled:
- Claude API listens to new messages
- Auto-replies using AI instructions
- Shows "AI Agent Active" badge
- Human can still take over anytime
```

#### Show AI Messages  
```
Different styling for AI-generated replies
Show "AI suggested" label
```

---

## Starting Code: Phase 1

### src/components/InboxList.jsx
```jsx
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function InboxList({ onSelectChat }) {
  const [conversations, setConversations] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      try {
        const { data } = await api.get('/conversations');
        setConversations(data);
      } catch (err) {
        console.error('Failed to load conversations', err);
      } finally {
        setLoading(false);
      }
    }
    fetch();
  }, []);

  const filtered = conversations.filter(c => {
    if (filter === 'unread' && !c.unread) return false;
    if (filter === 'resolved' && c.status !== 'resolved') return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="w-80 border-r bg-white overflow-y-auto h-full">
      {/* Search & Filters */}
      <div className="p-4 border-b space-y-3 sticky top-0 bg-white">
        <input
          type="text"
          placeholder="Search conversations..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-emerald-500"
        />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {['all', 'unread', 'resolved'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap ${
                filter === f ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation List */}
      {loading ? (
        <div className="p-8 text-center text-gray-500 text-sm">Loading conversations...</div>
      ) : filtered.length === 0 ? (
        <div className="p-8 text-center text-gray-500 text-sm">No conversations found</div>
      ) : (
        filtered.map(c => (
          <button
            key={c.id}
            onClick={() => onSelectChat(c.id)}
            className="w-full text-left p-4 border-b hover:bg-emerald-50 transition"
          >
            <div className="flex justify-between items-start mb-2">
              <span className="font-semibold text-sm text-gray-900">{c.name}</span>
              <span className="text-xs text-gray-500">{c.lastTime}</span>
            </div>
            <p className="text-xs text-gray-600 mb-2 line-clamp-1">{c.lastMessage || 'No messages'}</p>
            <div className="flex justify-between items-center text-xs">
              <span className={`px-2 py-1 rounded font-medium ${
                c.stage === 'Won' ? 'bg-emerald-100 text-emerald-700'
                : c.stage === 'Demo' ? 'bg-indigo-100 text-indigo-700'
                : c.stage === 'Qualified' ? 'bg-amber-100 text-amber-700'
                : 'bg-gray-100 text-gray-700'
              }`}>
                {c.stage || 'New'}
              </span>
              {c.unread > 0 && (
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-[10px]">
                  {c.unread}
                </span>
              )}
            </div>
          </button>
        ))
      )}
    </div>
  );
}
```

### src/components/ChatWindow.jsx
```jsx
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function ChatWindow({ conversationId }) {
  const [chat, setChat] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      try {
        const { data } = await api.get(`/conversations/${conversationId}`);
        setChat(data);
      } catch (err) {
        console.error('Failed to load chat', err);
      } finally {
        setLoading(false);
      }
    }
    fetch();
  }, [conversationId]);

  if (loading) return <div className="flex-1 flex items-center justify-center text-gray-500">Loading...</div>;
  if (!chat) return <div className="flex-1 flex items-center justify-center text-gray-500">No conversation</div>;

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Chat Header */}
      <div className="px-6 py-4 border-b bg-white">
        <h2 className="font-bold text-gray-900">{chat.name}</h2>
        <p className="text-xs text-gray-500">{chat.phone} · {chat.city}</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
        {chat.messages.map(m => (
          <div key={m.id} className={`flex ${m.sender === 'agent' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs px-4 py-2 rounded-lg text-sm ${
              m.sender === 'agent'
                ? 'bg-emerald-600 text-white'
                : m.sender === 'ai'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-gray-200'
            }`}>
              <p className="break-words">{m.text}</p>
              <span className="text-xs opacity-75 mt-1 block">{m.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder for Composer (Phase 3) */}
      <div className="p-4 border-t bg-white">
        <p className="text-xs text-gray-500 text-center">Message composer coming in Phase 3</p>
      </div>
    </div>
  );
}
```

---

## Build Order
1. **Today** → Create all 4 Phase 1 components
2. **Connect to backend API** → Test with real data
3. **Days 2-3** → Add Phase 2 features
4. **Day 4** → Message composer (Phase 3)
5. **Day 5+** → AI features (Phase 4)
6. **Week 2** → Polish, mobile, deploy

---

## What You Already Have
- ✅ Login page
- ✅ Backend API skeleton
- ✅ Database with Conversations + Messages
- ✅ Beautiful mockup HTML showing all features

## What's Missing (Priority Order)
1. InboxList component (pull conversations from DB)
2. ChatWindow component (display messages)
3. CrmCard component (show contact info)
4. API endpoints to serve this data
5. Message composer (send WhatsApp)
6. AI integration

**Get Phase 1 working → You have an MVP** 🚀
