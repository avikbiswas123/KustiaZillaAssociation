from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from datetime import datetime

app = FastAPI(title="Kustia Zilla Association API")

# CORS middleware to allow Next.js frontend to connect
# For production, you can use allow_origin_regex or add specific domains
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        # Add your Vercel URL after deployment
        # "https://your-app.vercel.app",
    ],
    allow_origin_regex=r"https://.*\.vercel\.app",  # Allow all Vercel preview deployments
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Demo user credentials (for demo purposes only)
DEMO_USERS = {
    "admin@kustia.com": {"password": "admin123", "name": "Admin User", "role": "admin"},
    "alumni@kustia.com": {"password": "alumni123", "name": "Alumni User", "role": "alumni"},
    "member@kustia.com": {"password": "member123", "name": "Member User", "role": "member"},
}

# Registered users (stored in memory for demo - in production use database)
REGISTERED_USERS = {}

# Registered alumni data (stored in memory - real-time updates)
REGISTERED_ALUMNI = []

# Counter for alumni IDs
ALUMNI_ID_COUNTER = 1

# Association Information (public data)
ASSOCIATION_INFO = {
    "name": "Kustia Zilla Association",
    "established": "1990",
    "mission": "To connect and support alumni from Kustia Zilla, fostering professional growth, community development, and maintaining strong bonds among members.",
    "vision": "To be a leading alumni association that empowers members and contributes to the development of Kustia Zilla and Bangladesh.",
    "description": "Kustia Zilla Association is a non-profit organization dedicated to bringing together alumni from various educational institutions in Kustia district. We organize events, provide networking opportunities, and support community development initiatives.",
    "contact": {
        "email": "info@kustiaassociation.org",
        "phone": "+880-123-456-7890",
        "address": "Kustia, Khulna Division, Bangladesh"
    },
    "socialMedia": {
        "facebook": "https://facebook.com/kustiaassociation",
        "twitter": "https://twitter.com/kustiaassociation",
        "linkedin": "https://linkedin.com/company/kustiaassociation"
    }
}

# Advisors (public data)
ADVISORS = [
    {
        "id": 1,
        "name": "Dr. Mohammad Rahman",
        "title": "Chief Advisor",
        "profession": "Retired Professor, University of Dhaka",
        "bio": "Distinguished educator with over 40 years of experience in higher education. Former Dean of Faculty of Arts.",
        "image": None
    },
    {
        "id": 2,
        "name": "Adv. Fatema Khatun",
        "title": "Legal Advisor",
        "profession": "Senior Advocate, Supreme Court of Bangladesh",
        "bio": "Renowned legal expert specializing in constitutional law. Has represented numerous high-profile cases.",
        "image": None
    },
    {
        "id": 3,
        "name": "Eng. Abdul Karim",
        "title": "Technical Advisor",
        "profession": "Chief Engineer, Infrastructure Development Authority",
        "bio": "Expert in civil engineering and infrastructure development. Led multiple major infrastructure projects.",
        "image": None
    },
    {
        "id": 4,
        "name": "Dr. Roksana Begum",
        "title": "Medical Advisor",
        "profession": "Director, Kustia Medical College",
        "bio": "Distinguished medical professional with expertise in public health and medical education.",
        "image": None
    }
]

# Events (public data - stored in memory for demo)
EVENTS = [
    {
        "id": 1,
        "title": "Annual General Meeting 2024",
        "description": "Join us for our annual general meeting where we discuss the year's achievements and plan for the future.",
        "date": "2024-12-15",
        "time": "10:00 AM",
        "location": "Kustia Community Center",
        "type": "Meeting",
        "status": "upcoming"
    },
    {
        "id": 2,
        "title": "Alumni Networking Dinner",
        "description": "An evening of networking, food, and fellowship. Connect with fellow alumni and share your experiences.",
        "date": "2024-11-20",
        "time": "7:00 PM",
        "location": "Grand Hotel, Kustia",
        "type": "Networking",
        "status": "upcoming"
    },
    {
        "id": 3,
        "title": "Career Development Workshop",
        "description": "Professional development workshop focusing on career advancement, resume building, and interview skills.",
        "date": "2024-10-25",
        "time": "2:00 PM",
        "location": "Online (Zoom)",
        "type": "Workshop",
        "status": "completed"
    },
    {
        "id": 4,
        "title": "Community Service Day",
        "description": "Volunteer event to give back to the community. We'll be organizing a health camp and educational support program.",
        "date": "2024-12-05",
        "time": "9:00 AM",
        "location": "Kustia Central Park",
        "type": "Community Service",
        "status": "upcoming"
    }
]

# Notices (public data - stored in memory for demo)
NOTICES = [
    {
        "id": 1,
        "title": "Registration Open for New Alumni",
        "content": "We are pleased to announce that registration is now open for new alumni members. Join our growing community and connect with fellow graduates.",
        "date": "2024-10-01",
        "category": "Announcement",
        "priority": "high"
    },
    {
        "id": 2,
        "title": "Annual General Meeting Notice",
        "content": "All members are hereby notified that the Annual General Meeting will be held on December 15, 2024 at 10:00 AM at Kustia Community Center. Your presence is highly appreciated.",
        "date": "2024-10-10",
        "category": "Meeting",
        "priority": "high"
    },
    {
        "id": 3,
        "title": "Scholarship Program for Students",
        "content": "Applications are now open for the annual scholarship program. Eligible students from Kustia district can apply before November 30, 2024.",
        "date": "2024-10-05",
        "category": "Scholarship",
        "priority": "medium"
    },
    {
        "id": 4,
        "title": "Website Launch",
        "content": "We are excited to launch our new website! This platform will help us stay connected and share important updates with all members.",
        "date": "2024-09-28",
        "category": "Announcement",
        "priority": "medium"
    }
]

class LoginRequest(BaseModel):
    email: str
    password: str

class LoginResponse(BaseModel):
    success: bool
    message: str
    user: Optional[dict] = None
    token: Optional[str] = None

class RegistrationRequest(BaseModel):
    name: str
    email: str
    password: str
    batch: str
    profession: str
    currentLocation: str
    phone: Optional[str] = None
    achievements: Optional[str] = ""
    bio: Optional[str] = ""
    linkedin: Optional[str] = ""
    website: Optional[str] = ""

class RegistrationResponse(BaseModel):
    success: bool
    message: str
    user: Optional[dict] = None
    token: Optional[str] = None

@app.get("/")
def read_root():
    return {"message": "Kustia Zilla Association API", "status": "running"}

@app.post("/api/login", response_model=LoginResponse)
def login(credentials: LoginRequest):
    """Login endpoint - accepts demo users or registered users"""
    email = credentials.email
    password = credentials.password
    
    # Check demo users first
    if email in DEMO_USERS and DEMO_USERS[email]["password"] == password:
        user = DEMO_USERS[email].copy()
        user["email"] = email
        token = f"demo_token_{email.replace('@', '_at_')}"
        return LoginResponse(
            success=True,
            message="Login successful",
            user=user,
            token=token
        )
    # Check registered users
    elif email in REGISTERED_USERS and REGISTERED_USERS[email]["password"] == password:
        user = REGISTERED_USERS[email].copy()
        user["email"] = email
        token = f"token_{email.replace('@', '_at_')}"
        return LoginResponse(
            success=True,
            message="Login successful",
            user=user,
            token=token
        )
    else:
        raise HTTPException(status_code=401, detail="Invalid email or password")

@app.post("/api/register", response_model=RegistrationResponse)
def register(user_data: RegistrationRequest):
    """Register a new alumni member"""
    global ALUMNI_ID_COUNTER
    
    email = user_data.email
    
    # Check if email already exists
    if email in DEMO_USERS or email in REGISTERED_USERS:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create new user account
    new_user = {
        "password": user_data.password,
        "name": user_data.name,
        "role": "alumni",
        "email": email
    }
    REGISTERED_USERS[email] = new_user
    
    # Create alumni profile
    alumni_profile = {
        "id": ALUMNI_ID_COUNTER,
        "name": user_data.name,
        "email": email,
        "batch": user_data.batch,
        "profession": user_data.profession,
        "currentLocation": user_data.currentLocation,
        "phone": user_data.phone or "",
        "achievements": user_data.achievements or "",
        "bio": user_data.bio or "",
        "linkedin": user_data.linkedin or "",
        "website": user_data.website or "",
        "registeredAt": datetime.now().isoformat()
    }
    
    REGISTERED_ALUMNI.append(alumni_profile)
    ALUMNI_ID_COUNTER += 1
    
    # Generate token
    token = f"token_{email.replace('@', '_at_')}"
    
    return RegistrationResponse(
        success=True,
        message="Registration successful",
        user=new_user,
        token=token
    )

@app.get("/api/alumni")
def get_alumni(email: Optional[str] = None):
    """Get all registered alumni (real-time list)"""
    # Return all registered alumni
    return {"alumni": REGISTERED_ALUMNI, "count": len(REGISTERED_ALUMNI)}

@app.get("/api/alumni/{alumni_id}")
def get_alumni_profile(alumni_id: int):
    """Get detailed profile of a specific alumni"""
    for alumni in REGISTERED_ALUMNI:
        if alumni["id"] == alumni_id:
            return alumni
    raise HTTPException(status_code=404, detail="Alumni not found")

@app.get("/api/user/{email}")
def get_user_info(email: str):
    """Get user information"""
    if email in DEMO_USERS:
        user = DEMO_USERS[email].copy()
        user["email"] = email
        return user
    elif email in REGISTERED_USERS:
        user = REGISTERED_USERS[email].copy()
        user["email"] = email
        return user
    raise HTTPException(status_code=404, detail="User not found")

# Public endpoints (no authentication required)

@app.get("/api/association")
def get_association_info():
    """Get association information (public)"""
    return ASSOCIATION_INFO

@app.get("/api/advisors")
def get_advisors():
    """Get list of advisors (public)"""
    return {"advisors": ADVISORS, "count": len(ADVISORS)}

@app.get("/api/events")
def get_events():
    """Get all events (public)"""
    return {"events": EVENTS, "count": len(EVENTS)}

@app.get("/api/notices")
def get_notices():
    """Get all notices (public)"""
    return {"notices": NOTICES, "count": len(NOTICES)}

