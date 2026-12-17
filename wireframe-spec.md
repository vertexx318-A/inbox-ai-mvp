# Inbox AI: MVP Wireframe Spec (5 Screens)

**Purpose:** Clinic owners see their WhatsApp inbox, AI-suggested replies, appointment capture, and basic analytics — all in one shared dashboard.

**Key principle:** Keep it simple. This is an MVP demo. No fancy animations, no edge cases. Focus on the main flow: Message → AI suggests reply → Appointment auto-captured.

---

## Screen 1: Inbox (Main Dashboard)

**What:** The hub. Clinic staff see all WhatsApp messages in one place.

**Layout:**
- **Header (top):** 
  - App logo + "Inbox AI" (left)
  - Clinic name: "Dr. Sharma's Clinic" (center)
  - User profile / Settings icon (right)

- **Left sidebar (20% width):**
  - "Messages" (highlighted, active)
  - "Patients"
  - "Analytics"
  - "Settings"

- **Main content (80% width):**
  - **Search bar:** "Search patients or messages"
  - **Message list (inbox):** 
    - Each message row shows:
      - Patient name + avatar (small circle, initials)
      - Last message preview (truncated, 1 line)
      - Timestamp (e.g., "2 min ago")
      - Unread badge (if unread): red dot
    - Messages sorted: newest first
    - Example messages:
      - "Priya Sharma: Hi doc, got appointment tomorrow at 3?"
      - "Ramesh Kumar: Can I reschedule from Friday?"
      - "Mobile number: Appointment confirmation - see you tomorrow"

- **Right panel (compose area):**
  - Selected message thread opens here (or "Select a message" placeholder)
  - Shows full conversation (message thread)
  - Input box at bottom: "Reply or select AI suggestion"

---

## Screen 2: Message Thread + AI Reply (In Inbox)

**What:** Clinic staff click a message → it expands in the right panel. AI suggestion appears. Staff clicks "Send" or edits.

**Layout (right panel expands):**
- **Thread header:**
  - Patient name: "Priya Sharma"
  - Phone: "+91 98765 43210"
  - Last message time

- **Conversation:**
  - Messages shown chronologically (oldest top, newest bottom)
  - Staff replies in blue bubbles (right), patient in gray (left)
  - Example:
    - Priya (8:30am): "Hi doc, got appointment tomorrow at 3?"
    - Staff (8:35am): "Yes confirmed ✓"
    - Priya (8:36am): "Thanks!"

- **AI Suggestion box (highlighted, light blue background):**
  - **Label:** "AI Suggestion"
  - **Suggested reply:** 
    - *"Yes, your appointment is confirmed tomorrow at 3 PM. Please arrive 10 minutes early. Address: [clinic address]"*
  - **Buttons below suggestion:**
    - **"Send"** (green, primary)
    - **"Edit"** (gray, secondary — opens text box to edit before sending)
    - **"Discard"** (gray, tertiary)

- **Manual reply box (below suggestion):**
  - Text input: "Type your reply..."
  - Send button (arrow icon)

- **Auto-capture indicator (small):**
  - "✓ Appointment captured: Tomorrow 3 PM" (green text, small)
  - Shows that the system auto-detected the appointment from this thread

---

## Screen 3: Patients Directory

**What:** View all patients, search, see contact history at a glance.

**Layout:**
- **Same header + left sidebar**

- **Main content:**
  - **Filter/search bar:** "Search patients by name, phone, or last visit"
  - **Patients table:**
    - Columns: Patient Name | Phone | Last Message | Last Visit | Status
    - Rows (sortable):
      - Priya Sharma | +91 98765 43210 | "2 min ago" | Dec 15 | Active
      - Ramesh Kumar | +91 87654 32109 | "1 hour ago" | Dec 10 | Active
      - Neha Patel | +91 76543 21098 | "3 days ago" | Nov 28 | Inactive

  - **Click a patient row** → opens patient detail card:
    - Full phone, email (if captured)
    - Appointment history (last 5 appointments)
    - Message count
    - Last visit date

---

## Screen 4: Analytics (Simple Dashboard)

**What:** One-page snapshot of clinic activity. Clinic owner sees: volume, response time, appointment capture rate.

**Layout:**
- **Same header + left sidebar**

- **Main content:**
  - **Date range selector (top):** "This Week" (dropdown: This Month, Last 3 Months, Custom)

  - **4 stat tiles (grid, 2x2):**
    1. **Messages Received:** "342" (big number, gray text)
       - "↑ 15% vs last week" (small green text)
    
    2. **AI Replies Sent:** "287" (big number)
       - "84% adoption" (small gray text)
    
    3. **Appointments Captured:** "23" (big number, green)
       - "From messages" (small gray text)
    
    4. **Avg Response Time:** "4.2 min" (big number, yellow)
       - "Faster than last week" (small green text)

  - **Simple chart (line or bar):**
    - X-axis: Days of week (Mon–Sun)
    - Y-axis: Message count
    - Title: "Messages Per Day (This Week)"
    - Just 1 chart; no need for fancy interactions

---

## Screen 5: Settings

**What:** Basic clinic config. Keep it minimal for MVP.

**Layout:**
- **Same header + left sidebar**

- **Main content (form):**
  - **Clinic Information**
    - Clinic Name: "Dr. Sharma's Clinic" (editable text field)
    - Clinic Address: "123 Main St, Guwahati" (editable)
    - Clinic Phone: "+91 361 123 4567" (editable)
    - Save button

  - **WhatsApp Configuration**
    - Connected WhatsApp Number: "+91 98765 43210" ✓ (green checkmark, read-only)
    - "Change number" link (not implemented yet, just placeholder)

  - **Team**
    - Team members: "Dr. Sharma (Owner), Priya (Staff)" (read-only list for now)
    - "Add team member" link (not implemented yet)

  - **AI Settings (basic)**
    - "Enable AI reply suggestions" (toggle, ON)
    - "Auto-capture appointments from messages" (toggle, ON)
    - Save button

---

## Design Notes

1. **Color scheme (MVP simple):**
   - Primary: Blue (#007AFF or similar — clinic-friendly, professional)
   - Accent: Green (#34C759 — for confirmations, success)
   - Background: Light gray (#F8F8F8)
   - Text: Dark gray (#333) on white

2. **Typography:**
   - Headers: Bold, 18-20px
   - Body text: Regular, 14px
   - Input labels: Medium, 12px, slightly gray

3. **Icons (use simple, free icons from Figma's built-in library or Feather icons):**
   - Messages icon (inbox)
   - People icon (patients)
   - Chart icon (analytics)
   - Gear icon (settings)

4. **Spacing:** Consistent 16px margins/padding throughout

5. **Mobile preview:** Show mobile mockup of Inbox side-by-side with desktop (responsive hint, but focus on desktop for MVP)

---

## How to Build This in Figma

1. **Create a new file:** "Inbox AI - MVP"
2. **Set up frames:**
   - Frame 1: "Inbox" (1280x800)
   - Frame 2: "Message Thread" (1280x800)
   - Frame 3: "Patients" (1280x800)
   - Frame 4: "Analytics" (1280x800)
   - Frame 5: "Settings" (1280x800)

3. **Use Figma components:**
   - Create a "Button" component (Primary, Secondary, Tertiary)
   - Create a "Message Bubble" component
   - Create a "Stat Tile" component

4. **Duplicate and customize:** Use components to speed up design

5. **Export as PDF or screenshots** for the pitch deck & demo

---

## Success Metric for Day 1

✅ **5 clean, simple wireframes in Figma (or design tool of choice)**
- Each screen is clickable or at least visually clear
- Enough detail that a clinic owner can understand the flow in 5 minutes
- Ready to screenshot for the pitch deck (Day 3) and interactive demo (Day 4)
