# 🚀 Complete Deployment Guide

This guide walks you through deploying your portfolio to GitHub Pages step-by-step.

## Prerequisites Checklist

- [ ] Node.js installed (v16+)
- [ ] Git installed
- [ ] GitHub account created
- [ ] Firebase account created (free tier)
- [ ] Code editor (VS Code recommended)

---

## Part 1: Local Setup (15-20 minutes)

### Step 1: Download the Project

```bash
# Navigate to where you want the project
cd ~/Desktop

# Clone or download the project
# If you have the zip file, extract it
# Then navigate into the folder
cd portfolio-site
```

### Step 2: Install Dependencies

```bash
npm install
```

Wait for all packages to install (this may take a few minutes).

### Step 3: Set Up Firebase

1. **Create Firebase Project**
   - Go to https://console.firebase.google.com/
   - Click "Add project"
   - Project name: `umair-portfolio` (or your choice)
   - Disable Google Analytics (optional)
   - Click "Create project"

2. **Enable Authentication**
   - In Firebase Console, click "Authentication"
   - Click "Get started"
   - Click "Email/Password"
   - Enable the first option (Email/Password)
   - Click "Save"

3. **Create Admin User**
   - Still in Authentication
   - Click "Users" tab
   - Click "Add user"
   - Email: your email
   - Password: create a strong password
   - Click "Add user"
   - **IMPORTANT**: Save these credentials!

4. **Create Firestore Database**
   - In Firebase Console, click "Firestore Database"
   - Click "Create database"
   - Select "Start in production mode"
   - Choose your location (closest to you)
   - Click "Enable"

5. **Update Security Rules**
   - Click "Rules" tab
   - Replace with:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read: if true;
         allow write: if request.auth != null;
       }
     }
   }
   ```
   - Click "Publish"

6. **Get Firebase Config**
   - Click the gear icon (⚙️) → Project settings
   - Scroll down to "Your apps"
   - Click the web icon `</>`
   - App nickname: `Portfolio`
   - Click "Register app"
   - **Copy the config object** (you'll need this)

### Step 4: Configure Environment Variables

1. Create `.env` file in project root:
```bash
# Copy the example file
cp .env.example .env
```

2. Edit `.env` with your Firebase config:
```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=umair-portfolio.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=umair-portfolio
VITE_FIREBASE_STORAGE_BUCKET=umair-portfolio.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:abc...
```

### Step 5: Test Locally

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

**Test the Admin Panel:**
1. Go to `http://localhost:5173/admin/login`
2. Log in with your admin credentials
3. Try adding a test project
4. Check if it appears on the home page

If everything works, proceed to deployment!

---

## Part 2: GitHub Setup (10 minutes)

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `portfolio` (or your choice)
3. Set to Public
4. **DO NOT** initialize with README
5. Click "Create repository"

### Step 2: Push Your Code

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Portfolio with admin CMS"

# Add remote (replace with your username and repo)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## Part 3: Deploy to GitHub Pages (10 minutes)

### Step 1: Update Configuration

**In `package.json`:**
```json
{
  "homepage": "https://YOUR_USERNAME.github.io/portfolio"
}
```

**In `vite.config.js`:**

For project pages (recommended):
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',  // Match your repo name
})
```

For user pages (username.github.io):
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/',  // Root domain
})
```

### Step 2: Install gh-pages

```bash
npm install --save-dev gh-pages
```

### Step 3: Deploy

```bash
# Build and deploy
npm run deploy
```

Wait for the deployment to complete (1-2 minutes).

### Step 4: Configure GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" → "Pages"
3. Source: "Deploy from a branch"
4. Branch: `gh-pages`
5. Folder: `/ (root)`
6. Click "Save"

### Step 5: Wait and Visit

- Wait 2-5 minutes for GitHub to build
- Visit: `https://YOUR_USERNAME.github.io/portfolio`

---

## Part 4: Customize Content

### Update Your Resume

1. Create a PDF of your resume
2. Name it `resume.pdf`
3. Place it in the `public` folder
4. In the admin panel:
   - Go to Profile
   - Set Resume URL to `/resume.pdf`
   - Save

### Add Your Projects

1. Log in to admin panel: `your-site.com/admin`
2. Go to Projects
3. Click "Add Project"
4. Fill in all details
5. For video:
   - Upload to YouTube or Google Drive
   - Copy the URL
   - Select video type
   - Paste URL
   - Add thumbnail (optional)

### Update Personal Info

1. Admin → Profile
2. Update:
   - Name, title, tagline
   - About section
   - Contact info
   - Social links
3. Save changes

### Update Skills

1. Admin → Skills
2. Adjust skill levels with sliders
3. Add/remove skills as needed
4. Save changes

---

## Part 5: Updating Your Site

### Making Changes

```bash
# Pull latest changes
git pull

# Make your changes in the code
# ...

# Test locally
npm run dev

# Commit changes
git add .
git commit -m "Description of changes"
git push

# Deploy to GitHub Pages
npm run deploy
```

### Through Admin Panel

Most content updates can be done through the admin panel without touching code:
- Projects
- Skills
- Experience
- Education
- Profile info

Changes reflect immediately on the live site!

---

## Troubleshooting

### Site Shows 404
- Check GitHub Pages settings
- Verify `base` path in `vite.config.js`
- Wait 5 minutes after deployment
- Clear browser cache

### Admin Login Fails
- Check Firebase Auth is enabled
- Verify user exists in Firebase Console
- Check `.env` file has correct credentials
- Check browser console for errors

### Data Not Loading
- Check Firestore security rules
- Verify collections exist in Firestore
- Check browser console for errors
- Try logging out and back in

### Videos Not Playing
- Verify video URL format
- Check video is publicly accessible
- For Google Drive: ensure sharing is "Anyone with link"
- For YouTube: ensure video is not private

### Deploy Command Fails
- Check `gh-pages` is installed
- Verify repository remote is set
- Check you have push access
- Try: `git remote -v` to verify remote

---

## Performance Tips

### Optimize Images
- Use WebP format
- Compress before uploading
- Recommended size: under 500KB

### Video Tips
- Use thumbnails for faster loading
- Prefer YouTube/Drive over direct MP4
- Keep videos under 5 minutes

### Best Practices
- Keep projects count reasonable (5-10)
- Use concise descriptions
- Update content regularly
- Test on mobile devices

---

## Security Checklist

- [x] `.env` file is in `.gitignore`
- [x] Never commit Firebase credentials
- [x] Firestore rules allow read for all, write for auth only
- [x] Use strong admin password
- [x] Keep dependencies updated

---

## Next Steps

1. **Custom Domain** (Optional)
   - Buy a domain (e.g., from Namecheap, Google Domains)
   - Add to GitHub Pages settings
   - Update DNS records

2. **Analytics** (Optional)
   - Add Google Analytics
   - Track visitor stats

3. **SEO Optimization**
   - Update meta tags in `index.html`
   - Add description for each project
   - Submit to Google Search Console

4. **Contact Form Backend**
   - Use Firebase Functions
   - Or integrate EmailJS/FormSpree

---

## Support Resources

- **Firebase Docs**: https://firebase.google.com/docs
- **GitHub Pages Docs**: https://docs.github.com/pages
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com/docs

---

## Maintenance Schedule

**Weekly**: Check for broken links, update projects

**Monthly**: Update skills, add new experience

**Quarterly**: Review and optimize content

**Yearly**: Major redesign/updates

---

Good luck with your portfolio! 🚀
