# 🧠 MindMate - Mental Health Journaling App

[![Next.js](https://img.shields.io/badge/Next.js-16.0.0-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.0-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-11.x-orange)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC)](https://tailwindcss.com/)

A beautiful, modern mental health journaling web application that helps users track emotions, write daily reflections, and visualize mood patterns with stunning gradients and smooth animations.

![MindMate](https://img.shields.io/badge/Status-Production%20Ready-success)

---

## ✨ Features

- 🔐 **Secure Authentication** - Firebase Auth with email/password
- 📝 **Journal Entries** - Create, edit, delete personal reflections
- 😊 **Emotion Tracking** - Track 8 different emotions with color-coded UI
- 🔍 **Search & Filter** - Find entries by content, emotion, or date
- 📊 **Mood Statistics** - Beautiful charts showing emotional trends
- 👤 **Profile Management** - Update email and password
- 🎨 **Beautiful UI** - Gradient backgrounds, animations, glass-morphism
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm installed
- Firebase account

### Installation

```bash
# Install dependencies
pnpm install

# Create environment file
# Copy .env.example to .env.local and add your Firebase config

# Run development server
pnpm dev

# Open browser at http://localhost:3000
```

---

## 🛠 Tech Stack

- **Framework:** Next.js 16 with App Router & Turbopack
- **UI Library:** React 19
- **Styling:** Tailwind CSS v4
- **Backend:** Firebase (Auth + Firestore)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Language:** TypeScript

---

## 📦 Build & Deploy

### Build for Production
```bash
pnpm run build
```

### Start Production Server
```bash
pnpm start
```

### Deploy to Vercel
```bash
# Push to GitHub
git push origin main

# Deploy via Vercel Dashboard
# Add environment variables
# Deploy!
```

---

## 🔧 Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

---

## 📱 Pages

| Route | Description | Auth |
|-------|-------------|------|
| `/` | Landing page | ❌ |
| `/signup` | User registration | ❌ |
| `/login` | User login | ❌ |
| `/dashboard` | Main journal view | ✅ |
| `/add-entry` | Create new entry | ✅ |
| `/edit/[id]` | Edit entry | ✅ |
| `/mood-stats` | Statistics & charts | ✅ |
| `/profile` | User settings | ✅ |

---

## 🎨 Design Highlights

- **Gradient Colors:** Blue (#60A5FA) → Purple (#A78BFA) → Pink (#FBCFE8)
- **Animations:** Float, glow, bounce, hover effects
- **Emotion Colors:** Each emotion has unique gradient
- **Glass-morphism:** Backdrop blur effects
- **Responsive:** Mobile-first design

---

## 📚 Documentation

For detailed documentation, see [DOCUMENTATION.md](./DOCUMENTATION.md)

Includes:
- Complete setup guide
- Firebase configuration
- Database structure
- API reference
- Deployment instructions
- Troubleshooting guide

---

## 🔥 Firebase Setup

1. Create Firebase project
2. Enable Authentication (Email/Password)
3. Create Firestore Database
4. Set security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /entries/{entryId} {
      allow read, write: if request.auth != null && 
                          request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
  }
}
```

5. Copy config to `.env.local`

---

## 📸 Screenshots

### Landing Page
Beautiful gradient background with animated orbs and call-to-action buttons.

### Dashboard
Clean interface showing all journal entries with emotion badges and search filters.

### Entry Form
Intuitive form with grid-based emotion selector and gradient submit button.

### Mood Statistics
Interactive charts visualizing emotional patterns over time.

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

---

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Authentication by [Firebase](https://firebase.google.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)
- Charts by [Recharts](https://recharts.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)

---

## 📞 Support

For issues and questions:
- Check [DOCUMENTATION.md](./DOCUMENTATION.md)
- Review [Troubleshooting](#troubleshooting) section
- Open an issue on GitHub

---

**Built with ❤️ for mental wellness**

*Start your mental health journey today! 🧠✨*

---

## 🚀 Deployment Checklist

- [ ] Firebase project created
- [ ] Authentication enabled
- [ ] Firestore database created
- [ ] Security rules configured
- [ ] Environment variables set
- [ ] Build successful (`pnpm build`)
- [ ] Code pushed to GitHub
- [ ] Deployed to Vercel/Netlify
- [ ] Environment variables added to hosting
- [ ] Production URL tested
- [ ] All features working

---

**Version:** 1.0.0 | **Last Updated:** November 6, 2025
