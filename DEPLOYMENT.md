# Deployment Guide - Vercel + Backend Hosting

This guide will help you deploy the Kustia Zilla Association website.

## Architecture

- **Frontend (Next.js)**: Deploy on Vercel
- **Backend (FastAPI)**: Deploy on Railway, Render, or similar service

## Step 1: Deploy Backend (FastAPI)

### Option A: Railway (Recommended - Free tier available)

1. **Sign up at [Railway.app](https://railway.app)**

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo" or "Empty Project"

3. **Add Python Service**
   - Click "New" → "GitHub Repo" or "Empty Service"
   - If using GitHub, connect your repository

4. **Configure Service**
   - Set **Root Directory** to `backend`
   - Railway will auto-detect Python

5. **Set Environment Variables** (if needed)
   - Go to "Variables" tab
   - Add any required environment variables

6. **Deploy**
   - Railway will automatically detect `requirements.txt`
   - It will install dependencies and start the server

7. **Get Backend URL**
   - After deployment, Railway provides a URL like: `https://your-app.railway.app`
   - Copy this URL - you'll need it for the frontend

8. **Update CORS in Backend**
   - Update `backend/main.py` to allow your Vercel domain:
   ```python
   app.add_middleware(
       CORSMiddleware,
       allow_origins=[
           "http://localhost:3000",
           "https://your-app.vercel.app",  # Add your Vercel URL
           "https://*.vercel.app"  # Or allow all Vercel previews
       ],
       ...
   )
   ```

### Option B: Render (Free tier available)

1. **Sign up at [Render.com](https://render.com)**

2. **Create New Web Service**
   - Click "New" → "Web Service"
   - Connect your GitHub repository

3. **Configure Service**
   - **Name**: kustia-backend (or your choice)
   - **Environment**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Root Directory**: Leave empty (or set to project root)

4. **Deploy**
   - Render will build and deploy automatically
   - Get your backend URL from the dashboard

### Option C: PythonAnywhere (Free tier available)

1. **Sign up at [PythonAnywhere.com](https://www.pythonanywhere.com)**

2. **Upload Files**
   - Upload your `backend` folder via Files tab

3. **Create Web App**
   - Go to Web tab → "Add a new web app"
   - Choose Flask (we'll modify it)
   - Point to your `main.py` file

4. **Configure WSGI**
   - Edit the WSGI file to point to FastAPI app

## Step 2: Update Backend CORS

Update `backend/main.py` to allow your Vercel domain:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://your-app.vercel.app",  # Your Vercel URL
        "https://*.vercel.app"  # All Vercel previews
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Step 3: Deploy Frontend to Vercel

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   - Follow the prompts
   - It will ask for project settings (use defaults)
   - When asked about environment variables, skip for now

4. **Update vercel.json**
   - Edit `vercel.json` and replace `your-backend-url.railway.app` with your actual backend URL

5. **Redeploy**
   ```bash
   vercel --prod
   ```

### Method 2: GitHub Integration (Easier)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/your-repo.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository

3. **Configure Project**
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (leave as is)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

4. **Environment Variables** (if needed)
   - Add `NEXT_PUBLIC_API_URL` if you want to use environment variables
   - For now, we'll use `vercel.json` rewrites

5. **Update vercel.json**
   - After first deployment, update `vercel.json` with your backend URL
   - Redeploy from Vercel dashboard

6. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy automatically

## Step 4: Update Configuration Files

### Update vercel.json

Replace the backend URL in `vercel.json`:

```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://your-actual-backend-url.railway.app/:path*"
    }
  ]
}
```

### Update next.config.js (if needed)

If you want to use environment variables instead:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
```

Then add `NEXT_PUBLIC_API_URL` in Vercel environment variables.

## Step 5: Test Deployment

1. **Visit your Vercel URL**
   - Should be something like: `https://your-app.vercel.app`

2. **Test Features**
   - Check if public pages load
   - Test API calls
   - Verify backend connection

## Troubleshooting

### Backend not connecting?

1. **Check CORS settings** in backend
2. **Verify backend URL** in `vercel.json`
3. **Check backend logs** on Railway/Render
4. **Test backend directly**: Visit `https://your-backend-url.railway.app/api/association`

### Build errors on Vercel?

1. **Check build logs** in Vercel dashboard
2. **Ensure all dependencies** are in `package.json`
3. **Verify Node.js version** (Vercel uses Node 18+ by default)

### API calls failing?

1. **Check browser console** for errors
2. **Verify rewrite rules** in `vercel.json`
3. **Test backend endpoint** directly
4. **Check CORS headers** from backend

## Quick Deploy Commands

```bash
# Backend (Railway - after connecting repo)
# Just push to GitHub, Railway auto-deploys

# Frontend (Vercel CLI)
vercel login
vercel
vercel --prod
```

## Environment Variables (Optional)

If you want to use environment variables:

**Vercel Environment Variables:**
- `NEXT_PUBLIC_API_URL`: Your backend URL

**Backend Environment Variables (if needed):**
- Add any required variables in Railway/Render dashboard

## Notes

- **Free tiers** are available for both Vercel and Railway/Render
- **Automatic deployments** on git push (if connected to GitHub)
- **Preview deployments** for every pull request
- **Custom domains** can be added in both services

