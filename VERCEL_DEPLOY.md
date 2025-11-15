# Quick Vercel Deployment Guide

## 🚀 Fastest Way to Deploy

### Step 1: Deploy Backend (Choose One)

#### Option A: Railway (Easiest - 5 minutes)

1. Go to [railway.app](https://railway.app) and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your repository
4. Click "Add Service" → Select your repo
5. In settings, set **Root Directory** to `backend`
6. Railway auto-detects Python and deploys
7. **Copy your Railway URL** (e.g., `https://your-app.railway.app`)

#### Option B: Render (Alternative)

1. Go to [render.com](https://render.com) and sign up
2. Click "New" → "Web Service"
3. Connect GitHub repo
4. Settings:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Deploy and copy URL

### Step 2: Update Backend CORS

Edit `backend/main.py` and add your Vercel URL:

```python
allow_origins=[
    "http://localhost:3000",
    "https://*.vercel.app",  # Already added
    # Add your specific domain after deployment
],
```

### Step 3: Deploy Frontend to Vercel

#### Method 1: GitHub + Vercel (Recommended)

1. **Push to GitHub** (if not already):
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "Add New Project"
   - Import your repository

3. **Configure**:
   - Framework: Next.js (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

4. **Add Environment Variable**:
   - Go to "Environment Variables"
   - Add: `NEXT_PUBLIC_API_URL` = `https://your-backend-url.railway.app`
   - (Replace with your actual backend URL)

5. **Deploy**:
   - Click "Deploy"
   - Wait 2-3 minutes
   - Done! 🎉

#### Method 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Add environment variable
vercel env add NEXT_PUBLIC_API_URL
# Enter: https://your-backend-url.railway.app

# Deploy to production
vercel --prod
```

### Step 4: Test

1. Visit your Vercel URL (e.g., `https://your-app.vercel.app`)
2. Test all pages
3. Check browser console for errors

## 📝 Important Notes

- **Backend URL**: Update `NEXT_PUBLIC_API_URL` in Vercel environment variables
- **CORS**: Make sure backend allows your Vercel domain
- **Auto-deploy**: Every git push to main branch auto-deploys

## 🔧 Troubleshooting

**Backend not connecting?**
- Check `NEXT_PUBLIC_API_URL` in Vercel settings
- Verify backend is running (visit backend URL directly)
- Check CORS settings in backend

**Build failing?**
- Check Vercel build logs
- Ensure all dependencies in `package.json`

## ✅ You're Done!

Your site is now live at: `https://your-app.vercel.app`

