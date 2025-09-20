# Deployment Guide

## Quick Deploy to Vercel

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Follow prompts**:
   - Link to existing project? No
   - Project name: lost-found-portal
   - Directory: ./
   - Override settings? No

## Quick Deploy to Netlify

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Upload to Netlify**:
   - Go to [Netlify](https://netlify.com)
   - Drag and drop the `build` folder
   - Or connect your GitHub repository

## Environment Variables (if needed)

If you need to set environment variables:

### Vercel:
```bash
vercel env add FIREBASE_API_KEY
vercel env add FIREBASE_AUTH_DOMAIN
# ... etc
```

### Netlify:
- Go to Site Settings > Environment Variables
- Add your Firebase config variables

## Post-Deployment

1. **Update Firebase config** in `src/firebase/config.js` with production values
2. **Test all features**:
   - Student view
   - Teacher login
   - Add items
   - Mark as collected
   - Search/filter
   - Statistics

3. **Set up custom domain** (optional):
   - Vercel: Project Settings > Domains
   - Netlify: Site Settings > Domain Management

