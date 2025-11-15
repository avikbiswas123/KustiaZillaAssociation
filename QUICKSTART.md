# Quick Start Guide

## Step-by-Step Instructions to Run the Application

### Prerequisites Check
Make sure you have:
- ✅ Node.js 18+ installed (`node --version`)
- ✅ Python 3.8+ installed (`python --version`)
- ✅ npm installed (comes with Node.js)

### Step 1: Install Dependencies

**Open Terminal/PowerShell in the project directory**

**Install Frontend Dependencies:**
```powershell
npm install
```

**Install Backend Dependencies:**
```powershell
pip install -r requirements.txt
```

### Step 2: Start the Backend Server

**Option A: Using PowerShell Script**
```powershell
.\start-backend.ps1
```

**Option B: Manual Start (PowerShell)**
```powershell
cd backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Option C: Using Batch File (Command Prompt)**
```cmd
start-backend.bat
```

✅ **Backend should now be running on:** `http://localhost:8000`

You can verify by opening: http://localhost:8000 in your browser (should show API info)

### Step 3: Start the Frontend Server

**Open a NEW Terminal/PowerShell window** (keep the backend running)

```powershell
npm run dev
```

✅ **Frontend should now be running on:** `http://localhost:3000`

### Step 4: Access the Application

Open your browser and go to:
👉 **http://localhost:3000**

## What You Can Do Now

### Public Pages (No Login Required)
- Visit **About** page to see association information
- Check **Advisors** page
- View **Events** page
- Read **Notices** page
- **Register** as a new alumni member

### After Login
- View **Alumni Directory** (real-time list)
- See individual **Alumni Profiles**
- Search and filter alumni

## Demo Login Credentials

- **Admin:** `admin@kustia.com` / `admin123`
- **Alumni:** `alumni@kustia.com` / `alumni123`
- **Member:** `member@kustia.com` / `member123`

Or register a new account!

## Troubleshooting

### Backend won't start?
- Make sure Python is installed: `python --version`
- Check if port 8000 is available
- Try: `pip install fastapi uvicorn python-multipart pydantic`

### Frontend won't start?
- Make sure Node.js is installed: `node --version`
- Try: `npm install` again
- Check if port 3000 is available

### Can't connect frontend to backend?
- Make sure backend is running on port 8000
- Check `next.config.js` has the correct API rewrite rules
- Look for CORS errors in browser console

## Stopping the Servers

- **Backend:** Press `Ctrl+C` in the backend terminal
- **Frontend:** Press `Ctrl+C` in the frontend terminal

