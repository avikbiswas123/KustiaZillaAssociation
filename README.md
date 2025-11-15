# Kustia Zilla Association Website

A modern web application for Kustia Zilla Association built with Next.js frontend and FastAPI backend, featuring a registration system, login, and real-time alumni directory.

## Features

- 🔐 Demo login system (no actual authentication)
- 📝 Alumni registration with detailed profiles
- 👥 Real-time alumni directory (updates every 5 seconds)
- 🔍 Search and filter alumni by name, profession, location, and batch
- 👤 Detailed alumni profile pages
- 🎨 Modern and beautiful UI
- 📱 Responsive design

## Tech Stack

- **Frontend**: Next.js 14, React 18
- **Backend**: FastAPI
- **Styling**: CSS with modern gradients and animations

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Python 3.8+

### Installation

1. **Install Frontend Dependencies**
   ```bash
   npm install
   ```

2. **Install Backend Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application

1. **Start the FastAPI Backend**

   **For PowerShell:**
   ```powershell
   cd backend; python -m uvicorn main:app --reload
   ```
   Or use the provided script:
   ```powershell
   .\start-backend.ps1
   ```

   **For Command Prompt:**
   ```cmd
   start-backend.bat
   ```
   
   **For Bash/Linux/Mac:**
   ```bash
   cd backend && python -m uvicorn main:app --reload
   ```
   
   The backend will run on `http://localhost:8000`

2. **Start the Next.js Frontend** (in a new terminal)
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:3000`

## Demo Credentials

The application includes demo login credentials:

- **Admin**: `admin@kustia.com` / `admin123`
- **Alumni**: `alumni@kustia.com` / `alumni123`
- **Member**: `member@kustia.com` / `member123`

**Note**: You can also register new alumni accounts through the registration page. All registered alumni will appear in the real-time alumni directory.

## Project Structure

```
.
├── backend/
│   └── main.py                    # FastAPI backend
├── components/
│   └── LoginForm.js               # Login form component
├── pages/
│   ├── _app.js                    # Next.js app wrapper
│   ├── index.js                   # Home/login page
│   ├── about.js                   # Association information page (public)
│   ├── advisors.js                # Advisors page (public)
│   ├── events.js                  # Events page (public)
│   ├── notices.js                  # Notices page (public)
│   ├── register.js                # Alumni registration page (public)
│   ├── alumni.js                  # Legacy alumni view
│   ├── alumni-list.js             # Real-time alumni directory
│   └── alumni-profile/
│       └── [id].js                # Individual alumni profile page
├── styles/
│   └── globals.css                # Global styles
├── package.json                   # Frontend dependencies
├── requirements.txt               # Backend dependencies
└── README.md                     # This file
```

## API Endpoints

### Public Endpoints (No Authentication)
- `GET /api/association` - Get association information
- `GET /api/advisors` - Get list of advisors
- `GET /api/events` - Get all events
- `GET /api/notices` - Get all notices

### Authentication Endpoints
- `POST /api/login` - Login endpoint (supports demo users and registered users)
- `POST /api/register` - Register new alumni member

### Protected Endpoints (Authentication Required)
- `GET /api/alumni` - Get all registered alumni (real-time list)
- `GET /api/alumni/{alumni_id}` - Get detailed profile of a specific alumni
- `GET /api/user/{email}` - Get user information

## Pages

### Public Pages (No Authentication Required)
1. **Home/Login** (`/`) - Login page with navigation to public pages
2. **About** (`/about`) - Association information, mission, vision, and contact details
3. **Advisors** (`/advisors`) - List of association advisors with their profiles
4. **Events** (`/events`) - Upcoming and past events with filtering options
5. **Notices** (`/notices`) - Important announcements and notices from the association
6. **Registration** (`/register`) - Form to register as a new alumni member (public access)

### Protected Pages (Authentication Required)
7. **Alumni List** (`/alumni-list`) - Real-time directory of all registered alumni with search and filter
8. **Alumni Profile** (`/alumni-profile/[id]`) - Detailed profile page for each alumni
9. **My Alumni View** (`/alumni`) - Legacy view (for demo users)

## Real-Time Updates

The alumni list page automatically refreshes every 5 seconds to show newly registered alumni in real-time. All registered alumni are stored in memory and will be visible to all logged-in users.

## Notes

- This is a demo application with no actual authentication
- All data is stored in memory (not persisted - data resets on server restart)
- For production use, implement proper authentication, database, and security measures
- Registration creates both a user account and an alumni profile
- All registered alumni can be viewed by any logged-in user

