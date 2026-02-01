# ⚡ Quick Start Guide - Get Live in 1 Hour!

This is your fastest path to a live portfolio. Follow these steps in order.

---

## ⏱️ Step 1: Setup (15 minutes)

### A. Install Project
```bash
cd portfolio-site
npm install
```

### B. Create Firebase Project
1. Go to https://console.firebase.google.com
2. Click "Add project" → Name it → Create
3. Enable Authentication (Email/Password)
4. Create Firestore Database (Production mode)
5. Add a user in Authentication tab
6. Copy Firebase config from Project Settings

### C. Configure Environment
```bash
cp .env.example .env
# Edit .env with your Firebase credentials
```

### D. Test Locally
```bash
npm run dev
# Visit http://localhost:5173
# Login at http://localhost:5173/admin/login
```

**Checkpoint**: Can you login to admin panel? ✅

---

## ⏱️ Step 2: Customize (20 minutes)

### A. Update Profile
1. Login to admin
2. Go to Profile
3. Update:
   - Name, title, tagline
   - About section
   - Contact info
   - Social links

### B. Add 3-5 Projects
1. Go to Projects
2. Click "Add Project"
3. Fill details
4. Add at least 3 projects

### C. Update Skills
1. Go to Skills
2. Adjust skill levels
3. Add/remove as needed

### D. Add Your Resume
1. Save resume as `resume.pdf`
2. Put in `public/` folder
3. Update Resume URL in Profile to `/resume.pdf`

**Checkpoint**: Does your portfolio look personalized? ✅

---

## ⏱️ Step 3: Deploy (15 minutes)

### A. Create GitHub Repo
```bash
# On GitHub.com: Create new repository
# Name it "portfolio"
# Don't initialize with README
```

### B. Push Code
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

### C. Update Config
Edit `package.json`:
```json
"homepage": "https://YOUR_USERNAME.github.io/portfolio"
```

Edit `vite.config.js`:
```javascript
base: '/portfolio/'
```

### D. Deploy
```bash
npm run deploy
```

### E. Enable GitHub Pages
1. Go to repo → Settings → Pages
2. Source: gh-pages branch
3. Wait 3-5 minutes

**Checkpoint**: Is your site live? ✅

---

## ⏱️ Step 4: Final Polish (10 minutes)

### A. Test Everything
- [ ] All links work
- [ ] Resume downloads
- [ ] Projects display correctly
- [ ] Contact info is correct
- [ ] Videos play (if added)
- [ ] Mobile view works

### B. Share Your Portfolio
```
Your live site:
https://YOUR_USERNAME.github.io/portfolio

Admin panel:
https://YOUR_USERNAME.github.io/portfolio/admin
```

---

## 🆘 Quick Troubleshooting

### Can't Login to Admin?
- Check Firebase Auth is enabled
- Verify email/password in Firebase Console
- Clear browser cache

### Site Shows 404?
- Check GitHub Pages is enabled
- Verify `base` path in vite.config.js
- Wait 5 more minutes

### Changes Not Saving?
- Check browser console (F12)
- Verify Firestore security rules
- Check internet connection

---

## 📝 Quick Commands Reference

```bash
# Development
npm run dev          # Start local server

# Build
npm run build        # Build for production

# Deploy
npm run deploy       # Deploy to GitHub Pages

# Git
git add .
git commit -m "Update"
git push
npm run deploy       # After any code changes
```

---

## 🎯 What You've Accomplished

✅ Professional portfolio website
✅ Working admin panel
✅ Live on the internet
✅ Ready for job applications
✅ Easy to update anytime

---

## 🚀 Next Actions

1. **Share on LinkedIn**
   - Post your portfolio link
   - Mention you built it yourself

2. **Add to Resume**
   - Include portfolio URL
   - Mention tech stack used

3. **Update Regularly**
   - Add new projects
   - Update skills
   - Refresh content

4. **Get Feedback**
   - Ask peers to review
   - Test on different devices
   - Iterate and improve

---

## 💡 Pro Tips

1. **Update monthly** - Keep content fresh
2. **Add videos** - Show your projects in action
3. **Feature best work** - Mark top 2-3 projects as featured
4. **Mobile test** - Always check on phone
5. **Ask for reviews** - Get peer feedback

---

## 📚 Full Documentation

- **README.md** - Complete project overview
- **DEPLOYMENT.md** - Detailed deployment guide
- **ADMIN_GUIDE.md** - Admin panel reference
- **PROJECT_SUMMARY.md** - Technical architecture

---

## ✨ You're Done!

Congratulations! You now have a professional portfolio that:
- Looks great ✨
- Works perfectly 🚀
- Easy to update 📝
- Ready for recruiters 💼

**Share it with the world!** 🌍

Your portfolio URL: `https://YOUR_USERNAME.github.io/portfolio`

---

Need help? Check the documentation or troubleshooting sections!
