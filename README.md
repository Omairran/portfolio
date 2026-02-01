# Umair Ahmad - Portfolio Website with Admin CMS

A modern, responsive portfolio website with a fully-featured admin panel for content management. Built with React, Tailwind CSS, Framer Motion, and Firebase.

## ✨ Features

### Public Site
- 🎨 **Modern Design**: Clean, professional UI with dark/light mode
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- ⚡ **Smooth Animations**: Framer Motion for delightful interactions
- 🎬 **Video Support**: YouTube, Google Drive, and direct MP4 embedding
- 📊 **Dynamic Content**: All content loads from Firebase
- 🔍 **SEO Optimized**: Meta tags and OpenGraph support
- ♿ **Accessible**: ARIA labels and semantic HTML

### Admin Panel (CMS)
- 🔐 **Secure Authentication**: Firebase Auth protection
- 📝 **Profile Management**: Update personal info, contact details, resume
- 🚀 **Project Management**: Add/edit/delete projects with video support
- 💼 **Experience Management**: Manage work experience timeline
- 🎓 **Education Management**: Update educational background
- 🛠️ **Skills Management**: Update all skill categories with proficiency levels
- 🎯 **Featured Projects**: Mark important projects as featured
- 📹 **Video Integration**: Support for YouTube, Google Drive, MP4

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git
- Firebase account (free tier works)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable **Authentication** → Email/Password
   - Create **Firestore Database** (start in production mode)
   - Enable **Storage** (for future resume uploads)
   - Copy your Firebase config

4. **Create environment file**
   Create `.env` in the root directory:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

5. **Initialize Firestore Data**
   - Run the development server: `npm run dev`
   - Log in to admin panel (create user in Firebase Auth first)
   - The initial data will be loaded automatically
   - Update content through the admin panel

6. **Create Admin User**
   - Go to Firebase Console → Authentication
   - Click "Add User"
   - Enter your email and password
   - This user will have admin access

### Development

```bash
npm run dev
```
Visit `http://localhost:5173`

## 📦 Deployment to GitHub Pages

### 1. Update Configuration

In `package.json`, update the homepage:
```json
"homepage": "https://YOUR_USERNAME.github.io/YOUR_REPO_NAME"
```

In `vite.config.js`, update the base:
```javascript
export default defineConfig({
  base: '/YOUR_REPO_NAME/',  // For project pages
  // OR
  base: '/',  // For user/org pages (username.github.io)
})
```

### 2. Deploy

```bash
npm run build
npm run deploy
```

### 3. Configure GitHub Pages
- Go to your repository → Settings → Pages
- Source: Deploy from branch `gh-pages`
- Wait 2-3 minutes for deployment

Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

## 🎯 Project Structure

```
portfolio-site/
├── public/
│   └── resume.pdf              # Place your resume here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation with theme toggle
│   │   ├── Hero.jsx            # Hero section
│   │   ├── About.jsx           # About & education
│   │   ├── Skills.jsx          # Skills showcase
│   │   ├── Projects.jsx        # Projects grid
│   │   ├── Experience.jsx      # Work experience
│   │   ├── Contact.jsx         # Contact form
│   │   ├── Footer.jsx          # Footer
│   │   ├── VideoPlayer.jsx     # Video modal component
│   │   └── ProtectedRoute.jsx  # Route protection
│   ├── contexts/
│   │   ├── AuthContext.jsx     # Authentication state
│   │   └── ThemeContext.jsx    # Dark/light mode
│   ├── data/
│   │   └── initialData.js      # Initial data & schemas
│   ├── pages/
│   │   ├── Home.jsx            # Main public page
│   │   └── admin/
│   │       ├── AdminLogin.jsx  # Admin login
│   │       ├── AdminDashboard.jsx
│   │       └── panels/
│   │           ├── ProfilePanel.jsx
│   │           ├── ProjectsPanel.jsx
│   │           ├── SkillsPanel.jsx
│   │           ├── ExperiencePanel.jsx
│   │           └── EducationPanel.jsx
│   ├── services/
│   │   └── dataService.js      # Firebase operations
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   ├── firebase.js             # Firebase config
│   └── index.css               # Global styles
├── .env                        # Environment variables
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 📹 Video Support

### YouTube
```javascript
videoType: 'youtube'
videoUrl: 'https://www.youtube.com/watch?v=VIDEO_ID'
```

### Google Drive
1. Upload video to Google Drive
2. Right-click → Get Link → Change to "Anyone with the link"
3. Copy the link:
```javascript
videoType: 'drive'
videoUrl: 'https://drive.google.com/file/d/FILE_ID/view'
```

### Direct MP4
```javascript
videoType: 'mp4'
videoUrl: 'https://example.com/video.mp4'
```

## 🔥 Firebase Security Rules

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read for all
    match /{document=**} {
      allow read: if true;
    }
    
    // Allow write only for authenticated users
    match /{document=**} {
      allow write: if request.auth != null;
    }
  }
}
```

### Storage Rules (for future use)
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#0ea5e9',  // Change to your brand color
    // ...
  }
}
```

### Fonts
Edit `tailwind.config.js` and update Google Fonts link in `index.html`

### Content
Use the admin panel at `/admin` to update all content

## 🐛 Troubleshooting

### Firebase Auth Error
- Ensure email/password authentication is enabled in Firebase Console
- Check that environment variables are correctly set

### Deployment Issues
- Clear browser cache
- Check GitHub Pages settings
- Verify `base` path in `vite.config.js`

### Data Not Showing
- Check Firebase Firestore rules
- Open browser console for errors
- Verify Firebase credentials in `.env`

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🙏 Credits

Built with:
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Firebase](https://firebase.google.com/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [Vite](https://vitejs.dev/)

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review Firebase documentation
3. Create an issue on GitHub

---

Made with ❤️ by Umair Ahmad
