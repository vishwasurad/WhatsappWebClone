# Render Deployment Guide

## Backend Deployment on Render

### Step 1: Prepare Your Repository
1. Push your code to GitHub with the new .gitignore files
2. Make sure your MongoDB Atlas connection string is ready

### Step 2: Deploy Backend on Render
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: `whatsapp-backend` (or your preferred name)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: `Free`
```

### Step 4: Deploy
- Click "Create Web Service"
- Render will automatically build and deploy your backend
- Copy the generated URL (e.g., `https://whatsapp-backend-abc123.onrender.com`)

## Frontend Deployment on Render

### Step 1: Update Frontend Environment
1. Update `frontend/.env.production` with your backend URL:
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
VITE_SOCKET_URL=https://your-backend-url.onrender.com
```

### Step 2: Deploy Frontend on Render
1. In Render Dashboard, click "New" → "Static Site"
2. Connect your GitHub repository
3. Configure the service:
   - **Name**: `whatsapp-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

### Step 3: Set Environment Variables
Add these environment variables in your static site settings:
```
VITE_API_URL=https://your-backend-url.onrender.com/api
VITE_SOCKET_URL=https://your-backend-url.onrender.com
```

### Step 4: Deploy
- Click "Create Static Site"
- Render will build and deploy your frontend
- Copy the generated URL for your submission

## Alternative: Deploy Frontend on Vercel

If you prefer Vercel for the frontend:

1. Install Vercel CLI: `npm i -g vercel`
2. In the frontend directory: `vercel`
3. Set environment variables in Vercel dashboard
4. Your frontend will be deployed automatically

## Process Sample Data

After backend deployment, you need to process the sample payloads:

### Option 1: Add to Startup Script
Add this to your `backend/server.js` to process payloads on startup:

```javascript
// Add at the top of server.js
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

// Process payloads on startup (production only)
if (process.env.NODE_ENV === 'production') {
  setTimeout(async () => {
    try {
      // Import and run payload processor
      const { default: processPayloads } = await import('./scripts/processPayloads.js');
      console.log('Processing sample payloads...');
      // Run payload processing logic here
    } catch (error) {
      console.log('Payloads already processed or error:', error.message);
    }
  }, 5000); // Wait 5 seconds for DB connection
}
```

### Option 2: Manual Processing
After deployment, you can run the payload processor manually using Render's shell access.

## Final URLs

After successful deployment, you'll have:
- **Backend API**: `https://your-backend-name.onrender.com`
- **Frontend App**: `https://your-frontend-name.onrender.com` or `https://your-app.vercel.app`

Use the frontend URL for your assignment submission!

## Troubleshooting

### Common Issues:
1. **CORS Errors**: Make sure your backend CORS settings include your frontend domain
2. **Environment Variables**: Double-check all environment variables are set correctly
3. **Build Failures**: Check the build logs in Render dashboard
4. **MongoDB Connection**: Ensure your MongoDB Atlas IP whitelist includes 0.0.0.0/0

### Checking Logs:
- Backend logs: Available in Render dashboard under your web service
- Frontend build logs: Available in Render dashboard under your static site

### Testing Your Deployment:
1. Visit your frontend URL
2. Check if conversations load (indicates backend connection works)
3. Try sending a message to test the full flow
4. Check browser console for any errors
