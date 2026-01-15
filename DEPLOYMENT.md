# Vercel Deployment Guide

This guide will help you deploy your DSWP Wind Energy Forecasting website to Vercel.

## Prerequisites

- A [Vercel account](https://vercel.com/signup) (free tier works perfectly)
- Git repository (GitHub, GitLab, or Bitbucket)

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to a Git repository** (if not already done)
   ```bash
   git add .
   git commit -m "Configure for Vercel deployment"
   git push origin main
   ```

2. **Go to [Vercel Dashboard](https://vercel.com/)**
   - Click "Add New..." → "Project"
   - Import your Git repository

3. **Configure the project:**
   - **Framework Preset:** Other (or None)
   - **Root Directory:** `./` (leave as default)
   - **Build Command:** Leave empty
   - **Output Directory:** Leave empty
   - **Install Command:** Leave empty

4. **Click "Deploy"**
   - Vercel will automatically deploy your site
   - Your site will be live at `https://your-project-name.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   cd /Users/apple/dswp-energy
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? `Y`
   - Which scope? (select your account)
   - Link to existing project? `N`
   - Project name? (press Enter for default or type a custom name)
   - In which directory is your code located? `./`
   
5. **Deploy to production:**
   ```bash
   vercel --prod
   ```

## What the Configuration Does

The `vercel.json` file configures:

- **Rewrites:** All requests are routed to the `/website/` folder
  - `/` → `/website/index.html`
  - `/styles.css` → `/website/styles.css`
  - `/script.js` → `/website/script.js`

- **Security Headers:** Adds security headers to protect your site
  - X-Content-Type-Options
  - X-Frame-Options
  - X-XSS-Protection

- **Clean URLs:** Removes `.html` extensions from URLs

## Custom Domain (Optional)

1. Go to your project on Vercel Dashboard
2. Navigate to "Settings" → "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

## Files Excluded from Deployment

The `.vercelignore` file excludes:
- Jupyter Notebooks (`Notebooks/`)
- Large dataset files (`dataset/`)
- XML files
- Netlify configuration files
- Test files

This keeps your deployment small and fast.

## Troubleshooting

### Site shows 404 error
- Ensure the `website/` folder contains `index.html`, `styles.css`, and `script.js`
- Check Vercel deployment logs for errors

### Styles not loading
- Verify that `styles.css` and `script.js` are in the `website/` folder
- Check browser console for 404 errors

### Build fails
- Make sure your Git repository is up to date
- Verify that all files are committed

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Support](https://vercel.com/support)

## Success!

Once deployed, your website will be available at:
- **Vercel URL:** `https://your-project-name.vercel.app`

You can share this URL or configure a custom domain!
