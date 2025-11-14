# 🚀 How to Run the Project

## Prerequisites Check

Make sure you have installed on your system:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) - Check: `npm --version`
- **Git** (optional) - For version control

### Verify Installation
```powershell
# Check Node.js version
node --version
# Should show: v16.x.x or higher

# Check npm version
npm --version
# Should show: 7.x.x or higher
```

---

## Step 1: Open Terminal

### On Windows (Recommended)
1. Press `Windows Key + R`
2. Type `powershell`
3. Press Enter
4. You'll see a PowerShell window open

### Or using VS Code
1. Open VS Code
2. Press `Ctrl + ~` (backtick)
3. Terminal opens at the bottom

---

## Step 2: Navigate to Project Folder

```powershell
# Navigate to the project directory
cd "C:\Users\KrishnatDev\Desktop\MERN-Stack-Projects\customer-approval-system"

# Verify you're in the right folder (you should see package.json)
ls
# or
dir
```

**Expected Output:**
```
Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d-----        11/13/2025   2:30 PM                src
d-----        11/13/2025   2:30 PM                public
-a----        11/13/2025   2:30 PM           1234 package.json
-a----        11/13/2025   2:30 PM           5678 tsconfig.json
-a----        11/13/2025   2:30 PM            890 README.md
```

✅ If you see `package.json`, you're in the right place!

---

## Step 3: Install Dependencies

### First Time Installation (5-10 minutes)

```powershell
# Install all project dependencies
npm install
```

**What this does:**
- Downloads React, TypeScript, Chakra UI, and all other libraries
- Creates `node_modules` folder
- Generates `package-lock.json`

**Expected Output:**
```
added 1,234 packages in 2m30s
```

⚠️ **First time may take 5-10 minutes** - this is normal!

### If You Get Errors

**Error: npm is not recognized**
```powershell
# Reinstall Node.js from https://nodejs.org/
# Then restart your terminal
```

**Error: EACCES permission denied**
```powershell
# Try running PowerShell as Administrator
# Right-click PowerShell → Run as administrator
```

**Error: Network connection issues**
```powershell
# Try again or use this:
npm install --legacy-peer-deps
```

---

## Step 4: Start Development Server

### Launch the App

```powershell
# Start the development server
npm start
```

**What happens:**
- React development server starts
- Bundles code with hot-reload
- Opens browser automatically
- Shows compilation output in terminal

**Expected Output:**
```
Compiled successfully!

You can now view customer-approval-system in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.
```

✅ **App is now running!**

---

## Step 5: View UI in Browser

### Automatic
The browser should open automatically at `http://localhost:3000`

### Manual
1. Open any browser (Chrome, Firefox, Edge)
2. Go to: `http://localhost:3000`
3. You should see the Customer Approval System dashboard

### Expected UI
```
┌─────────────────────────────────────────┐
│                                         │
│    Customer Approval System             │
│    Manage and review customer ...       │
│                                         │
│  [All Customers] [Approved] [Rejected] │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ Rajesh Kumar                    │   │
│  │ rajesh.kumar@email.com          │   │
│  │ +91-9876543210                  │   │
│  │ Address: 123 MG Road, Bangalore │   │
│  │                                 │   │
│  │ [✓ Approve] [✗ Reject]         │   │
│  │              [View Details →]   │   │
│  └─────────────────────────────────┘   │
│                                         │
│  [Similar cards for other customers]   │
│                                         │
└─────────────────────────────────────────┘
```

---

## Step 6: Test the Application

### Test 1: View Dashboard Tabs

**Click on each tab:**
1. Click **"All Customers"** → See all customers
2. Click **"Approved"** → See only approved customers
3. Click **"Rejected"** → See rejected customers

### Test 2: View Customer Details

**Click "View Details →" button on any customer card:**
1. Shows full customer information
2. Shows customer ID, email, phone, address, city
3. Shows status badge (color-coded)
4. Shows "Back" button to return

### Test 3: Approve Customer (Complete Flow)

**On pending customer card:**
1. Click **"Approve"** button
2. Modal popup appears: "Please make sure provided user is verified successfully"
3. Click **"No"** to cancel or **"Yes, Approve"** to confirm
4. After approval:
   - Customer disappears from "All" and "Pending"
   - Appears in "Approved" tab
   - Success page shows (with back button)

### Test 4: Reject Customer (Complete Flow)

**On pending customer card:**
1. Click **"Reject"** button
2. Modal popup: "Edit & Resubmit" OR "Reject" options
3. Click **"Reject"** to confirm
4. After rejection:
   - Customer disappears from "All"
   - Appears in "Rejected" tab
   - Rejection details page shows
   - Auto-deletes after 24 hours

### Test 5: Edit Customer

**Option A: From rejection modal**
1. Click Reject → Choose "Edit"
2. Goes to Edit Customer page

**Option B: From customer details**
1. View Details → Click "Edit" (if available)
2. Goes to Edit Customer page
3. Can modify name, email, phone, address, city
4. Form validates on save
5. Returns to details page with updated info

---

## Troubleshooting

### Issue: Port 3000 Already in Use

**Error:**
```
Something is already running on port 3000
```

**Solution - Option A:**
```powershell
# Kill the process using port 3000
netstat -ano | findstr :3000
# Note the PID number, then:
taskkill /PID <PID> /F

# Then try npm start again
npm start
```

**Solution - Option B (Easier):**
```powershell
# Use different port
PORT=3001 npm start
# Then open http://localhost:3001
```

### Issue: npm start shows errors

**Common Error:**
```
Cannot find module 'react'
```

**Solution:**
```powershell
# Delete node_modules and reinstall
rm -r node_modules
npm install
npm start
```

### Issue: Page doesn't load (blank page)

**Check browser console:**
1. Press `F12` to open Developer Tools
2. Go to "Console" tab
3. Look for error messages
4. If you see errors, try:
   ```powershell
   npm run build
   ```

### Issue: Changes not reflecting

**Solution - Hard Refresh:**
1. Press `Ctrl + Shift + R` (hard refresh)
2. Or clear browser cache: `Ctrl + Shift + Delete`

---

## Development Workflow

### While Developing

```powershell
# Terminal 1: Keep this running (don't close it)
npm start

# Terminal 2 (new): For running commands
cd "C:\Users\KrishnatDev\Desktop\MERN-Stack-Projects\customer-approval-system"

# Run tests (if needed)
npm test

# Check build
npm run build
```

### Making Changes

**Hot Reload (Automatic):**
1. Edit any `.tsx`, `.ts`, `.css` file
2. Save the file (`Ctrl + S`)
3. Browser automatically refreshes
4. You see updated UI instantly

**Example:**
```typescript
// In dashboard.page.tsx
<Heading mb={2}>Customer Approval System</Heading>
// Change to:
<Heading mb={2}>🎯 Customer Management Portal</Heading>
// Save → Browser automatically updates
```

---

## Stopping the Server

### To Stop:
```powershell
# Press Ctrl + C in the terminal
# or
# Close the terminal window
```

### To Resume:
```powershell
# Just run npm start again
npm start
```

---

## Quick Reference Commands

| What to Do | Command |
|-----------|---------|
| Install dependencies | `npm install` |
| Start dev server | `npm start` |
| Build for production | `npm run build` |
| Run tests | `npm test` |
| Check if Node installed | `node --version` |
| Check if npm installed | `npm --version` |
| Clear cache & reinstall | `rm -r node_modules` + `npm install` |
| Use different port | `PORT=3001 npm start` |
| Kill process on port 3000 | `netstat -ano \| findstr :3000` |

---

## File Structure You'll See

```
customer-approval-system/
├── public/
│   └── index.html           ← Loads in browser
│
├── src/
│   ├── pages/
│   │   ├── dashboard/       ← Dashboard page (default)
│   │   ├── customer-details/
│   │   ├── edit-customer/
│   │   ├── approval-success/
│   │   ├── rejection-details/
│   │   └── error/
│   │
│   ├── context/
│   │   └── CustomerContext.tsx  ← Global state
│   │
│   ├── services/
│   │   ├── dashboard.service.ts
│   │   ├── customer-details.service.ts
│   │   ├── edit-customer.service.ts
│   │   ├── approval.service.ts
│   │   ├── rejection.service.ts
│   │   ├── response.service.ts
│   │   └── index.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── App.tsx              ← Routes configured here
│   └── index.tsx            ← Entry point
│
├── package.json             ← Dependencies list
├── tsconfig.json            ← TypeScript config
└── README.md
```

---

## What Happens When You Visit http://localhost:3000

### Behind the Scenes:

```
1. Browser requests: http://localhost:3000
   ↓
2. Server returns: public/index.html
   ↓
3. HTML loads: <div id="root"></div>
   ↓
4. React mounts: src/index.tsx
   ↓
5. App component loads: src/App.tsx
   ↓
6. CustomerProvider wraps app with Context
   ↓
7. Router sets up routes
   ↓
8. Default route "/" loads DashboardPage
   ↓
9. Dashboard displays with mock data
   ↓
10. UI renders in browser ✅
```

---

## Browser DevTools Tips

### Open Developer Tools
```
Windows/Linux: F12 or Ctrl + Shift + I
Mac: Cmd + Option + I
```

### Useful Tabs:
1. **Console** - See errors and logs
2. **Elements** - Inspect HTML structure
3. **Network** - See API calls (will be empty for mock data)
4. **Performance** - Check if app is slow
5. **Application** - View stored data

### Common Issues in Console:
- Red errors with `Cannot find module` → Run `npm install` again
- Yellow warnings about unused variables → Normal in development
- Network errors → Check if backend is running (we don't have one yet)

---

## Success Checklist ✅

- [ ] Opened PowerShell terminal
- [ ] Navigated to project folder
- [ ] Ran `npm install` (waiting for completion)
- [ ] Ran `npm start`
- [ ] Browser opened automatically at localhost:3000
- [ ] See dashboard with customer cards
- [ ] Can click tabs and see filtered lists
- [ ] Can click "View Details" and see customer info
- [ ] Can click "Approve" and see modal
- [ ] Can click "Reject" and see modal
- [ ] Can navigate between pages

**All checked? 🎉 Your project is running successfully!**

---

## Next Steps

### Try These:
1. Click through all the workflows
2. Test all three tabs
3. Try the approval flow completely
4. Try the rejection flow completely
5. Try the edit flow
6. Check each page in the browser

### Then:
1. Read the documentation files
2. Open the code and understand it
3. Try modifying something small
4. See how changes reflect instantly
5. Feel the power of hot reload! 🔥

---

## Keep Terminal Running

⚠️ **Important:** Keep the `npm start` terminal window open while developing!

If you close it:
- Dev server stops
- Browser shows error
- Open new terminal and run `npm start` again

---

## Tips & Tricks

### Keyboard Shortcuts in Terminal
```
Ctrl + C          - Stop npm start
Ctrl + L          - Clear terminal
Up Arrow          - Repeat last command
Ctrl + A          - Go to beginning of line
Ctrl + E          - Go to end of line
```

### Browser Shortcuts
```
F12               - Open DevTools
Ctrl + Shift + R  - Hard refresh (clear cache)
Ctrl + Tab        - Next tab
Ctrl + Shift + Tab - Previous tab
Ctrl + W          - Close tab
```

### VS Code Shortcuts
```
Ctrl + ~          - Toggle terminal
Ctrl + Shift + P  - Command palette
Ctrl + /          - Comment code
Ctrl + H          - Find & replace
```

---

## You're All Set! 🚀

Your project is complete and ready to run!

**Command to run everything:**
```powershell
cd "C:\Users\KrishnatDev\Desktop\MERN-Stack-Projects\customer-approval-system"; npm install; npm start
```

**Browser will open automatically at localhost:3000**

Enjoy exploring your Customer Approval System! 🎉
