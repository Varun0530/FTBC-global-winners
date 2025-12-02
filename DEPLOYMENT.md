# Vercel Deployment Guide

## Prerequisites
- A GitHub account
- A Vercel account (sign up at https://vercel.com)

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Prepare for deployment"
   git push origin main
   ```

2. **Go to Vercel Dashboard:**
   - Visit https://vercel.com/new
   - Sign in with your GitHub account

3. **Import your repository:**
   - Click "Import Project"
   - Select your repository from the list
   - Click "Import"

4. **Configure Project Settings:**
   - **Root Directory:** Set to `project` (since your app is in the project folder)
   - **Framework Preset:** Vite (should auto-detect)
   - **Build Command:** `npm run build` (already in vercel.json)
   - **Output Directory:** `dist` (already in vercel.json)
   - **Install Command:** `npm install` (already in vercel.json)

5. **Deploy:**
   - Click "Deploy"
   - Wait for the build to complete
   - Your app will be live at a URL like `your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Navigate to project folder:**
   ```bash
   cd project
   ```

3. **Login to Vercel:**
   ```bash
   vercel login
   ```

4. **Deploy:**
   ```bash
   vercel
   ```

5. **Follow the prompts:**
   - Set up and deploy? **Yes**
   - Which scope? (Select your account)
   - Link to existing project? **No** (for first deployment)
   - Project name? (Enter your project name)
   - Directory? **./** (current directory)
   - Override settings? **No**

6. **For production deployment:**
   ```bash
   vercel --prod
   ```

## Important Notes

- The `vercel.json` file is already configured in the `project` folder
- Make sure your `package.json` has the correct build script
- All routes will be handled by React Router (configured in vercel.json)
- The app will automatically rebuild on every push to your main branch

## Troubleshooting

- If build fails, check the build logs in Vercel dashboard
- Ensure Node.js version is compatible (Vercel uses Node 18.x by default)
- Check that all dependencies are listed in `package.json`



