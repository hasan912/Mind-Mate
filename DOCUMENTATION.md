# 🧠 MindMate - Mental Health Journaling App

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Building for Production](#building-for-production)
- [Deployment](#deployment)
- [Firebase Setup](#firebase-setup)
- [Pages & Routes](#pages--routes)
- [Components](#components)
- [Authentication](#authentication)
- [Database Structure](#database-structure)
- [UI/UX Design](#uiux-design)
- [Troubleshooting](#troubleshooting)

---

## 🌟 Overview

**MindMate** is a modern, beautiful mental health journaling web application that helps users track their emotions, write daily reflections, and visualize their mood patterns over time. Built with Next.js 16, React 19, Firebase, and Tailwind CSS, it offers a calming and engaging user experience with vibrant gradients and smooth animations.

### Purpose
- Help users maintain mental wellness through daily journaling
- Track emotional patterns and mood trends
- Provide a safe, private space for personal reflection
- Visualize mental health journey with charts and statistics

---

## ✨ Features

### Core Features
- ✅ **User Authentication** - Secure signup/login with Firebase Auth
- ✅ **Journal Entries** - Create, edit, and delete personal journal entries
- ✅ **Emotion Tracking** - Track 8 different emotions (Happy, Sad, Calm, Anxious, Angry, Neutral, Excited, Grateful)
- ✅ **Search & Filter** - Search entries by title/content and filter by emotion or date
- ✅ **Mood Statistics** - Visualize mood trends with interactive charts (Bar & Pie)
- ✅ **Profile Management** - Update email and password
- ✅ **Responsive Design** - Works beautifully on desktop, tablet, and mobile
- ✅ **Beautiful UI** - Gradient backgrounds, smooth animations, and modern design

### UI/UX Highlights
- 🎨 Vibrant gradient color scheme (Blue, Purple, Pink)
- ✨ Smooth animations and transitions
- 🎭 Emotion-specific color coding with emojis
- 🌊 Floating background orbs for depth
- 💫 Sparkle effects and hover animations
- 🎯 Glass-morphism effects
- 🔄 Loading states with spinners

---

## 🛠 Tech Stack

### Frontend
- **Next.js 16.0.0** - React framework with App Router and Turbopack
- **React 19.2.0** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Recharts** - Data visualization library

### Backend & Database
- **Firebase Authentication** - User authentication
- **Firebase Firestore** - NoSQL database
- **Firebase SDK** - Client-side Firebase integration

### Development Tools
- **pnpm** - Fast, disk space efficient package manager
- **ESLint** - Code linting
- **PostCSS** - CSS processing

---

## 📁 Project Structure

```
d:\code\
├── app/                          # Next.js App Router pages
│   ├── globals.css               # Global styles and Tailwind config
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home/Landing page
│   ├── add-entry/                # Add new journal entry
│   ├── dashboard/                # Main dashboard with entries
│   ├── edit/[id]/                # Edit existing entry
│   ├── login/                    # Login page
│   ├── signup/                   # Signup page
│   ├── mood-stats/               # Mood statistics page
│   └── profile/                  # User profile page
├── components/                    # Reusable React components
│   ├── auth-context.tsx          # Authentication context provider
│   ├── entry-card.tsx            # Journal entry card component
│   ├── entry-form.tsx            # Entry creation/edit form
│   ├── empty-state.tsx           # Empty state component
│   ├── mood-chart.tsx            # Mood visualization charts
│   ├── navigation.tsx            # Top navigation bar
│   ├── protected-route.tsx       # Route protection HOC
│   ├── search-filter.tsx         # Search and filter controls
│   ├── theme-provider.tsx        # Theme provider
│   └── ui/                       # shadcn/ui components
├── lib/                          # Utility libraries
│   ├── firebase.ts               # Firebase configuration
│   ├── firestore-utils.ts        # Firestore database operations
│   ├── types.ts                  # TypeScript type definitions
│   └── utils.ts                  # Utility functions
├── public/                       # Static assets
├── .env.local                    # Environment variables (not in repo)
├── .gitignore                    # Git ignore file
├── components.json               # shadcn/ui config
├── next.config.mjs               # Next.js configuration
├── package.json                  # Dependencies
├── pnpm-lock.yaml                # Lockfile
├── postcss.config.mjs            # PostCSS config
├── tsconfig.json                 # TypeScript config
└── DOCUMENTATION.md              # This file
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- Firebase account and project created

### Step 1: Clone or Download Project
```bash
cd d:\code
```

### Step 2: Install Dependencies
```bash
pnpm install
```

### Step 3: Configure Firebase
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing
3. Enable **Authentication** (Email/Password provider)
4. Enable **Firestore Database** (Start in production mode)
5. Get your Firebase config from Project Settings

### Step 4: Create Environment File
Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Step 5: Firestore Security Rules
Set up Firestore security rules:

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

### Step 6: Create Firestore Index (Optional)
If you need composite queries, create index for:
- Collection: `entries`
- Fields: `userId` (Ascending), `createdAt` (Descending)

---

## 🌍 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase API Key | `AIzaSyC...` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth Domain | `myapp.firebaseapp.com` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase Project ID | `myapp-12345` |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase Storage Bucket | `myapp.appspot.com` |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase Messaging Sender ID | `123456789` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase App ID | `1:123:web:abc` |

⚠️ **Important:** Never commit `.env.local` to version control!

---

## 🏃‍♂️ Running the Application

### Development Mode
```bash
pnpm dev
```
Opens at: `http://localhost:3000`

### Production Build
```bash
pnpm build
```

### Start Production Server
```bash
pnpm start
```

### Lint Code
```bash
pnpm lint
```

---

## 📦 Building for Production

### Build Command
```bash
pnpm run build
```

This will:
- ✅ Compile TypeScript
- ✅ Optimize assets
- ✅ Generate static pages
- ✅ Create production bundle
- ✅ Output to `.next` folder

### Build Output
```
Route (app)
┌ ○ /                    (Landing page)
├ ○ /add-entry          (Add entry)
├ ○ /dashboard          (Dashboard)
├ ƒ /edit/[id]          (Edit entry - dynamic)
├ ○ /login              (Login)
├ ○ /mood-stats         (Statistics)
├ ○ /profile            (Profile)
└ ○ /signup             (Signup)

○ = Static (pre-rendered)
ƒ = Dynamic (server-rendered on demand)
```

---

## 🌐 Deployment

### Vercel (Recommended)
Vercel is the easiest way to deploy Next.js apps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables from `.env.local`
   - Deploy!

3. **Configure Environment**
   - Add all `NEXT_PUBLIC_*` variables in Vercel dashboard
   - Redeploy if needed

### Other Platforms

#### Netlify
```bash
pnpm build
# Deploy .next folder
```

#### AWS Amplify
- Connect your GitHub repo
- Set build command: `pnpm run build`
- Set publish directory: `.next`
- Add environment variables

#### Docker
Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

Build and run:
```bash
docker build -t mindmate .
docker run -p 3000:3000 mindmate
```

---

## 🔥 Firebase Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name (e.g., "MindMate")
4. Disable Google Analytics (optional)
5. Create project

### 2. Enable Authentication
1. Go to **Authentication** → **Sign-in method**
2. Enable **Email/Password**
3. Save

### 3. Create Firestore Database
1. Go to **Firestore Database**
2. Click **Create database**
3. Start in **production mode**
4. Choose location closest to users
5. Create

### 4. Set Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /entries/{entryId} {
      // Users can only read/write their own entries
      allow read, write: if request.auth != null && 
                          request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
  }
}
```

### 5. Get Configuration
1. Go to **Project Settings** (gear icon)
2. Scroll to **Your apps**
3. Click **Web** icon (</>)
4. Register app
5. Copy config values to `.env.local`

---

## 🗺 Pages & Routes

| Route | Page | Description | Auth Required |
|-------|------|-------------|---------------|
| `/` | Home | Landing page with features | No |
| `/signup` | Signup | User registration | No |
| `/login` | Login | User login | No |
| `/dashboard` | Dashboard | Main journal entries view | Yes |
| `/add-entry` | Add Entry | Create new journal entry | Yes |
| `/edit/[id]` | Edit Entry | Edit existing entry | Yes |
| `/mood-stats` | Mood Stats | View statistics and charts | Yes |
| `/profile` | Profile | Manage account settings | Yes |

---

## 🧩 Components

### Main Components

#### `auth-context.tsx`
- Provides authentication state across app
- Manages user login/logout
- Handles auth persistence

#### `navigation.tsx`
- Top navigation bar
- Animated logo with brain emoji
- Gradient active states
- Mobile responsive menu

#### `entry-card.tsx`
- Displays individual journal entry
- Emotion-specific gradients
- Hover effects and animations
- Edit/Delete actions

#### `entry-form.tsx`
- Form for creating/editing entries
- Grid-based emotion selector
- Gradient submit button
- Form validation

#### `mood-chart.tsx`
- Bar and Pie chart visualization
- Toggle between chart types
- Vibrant emotion colors
- Built with Recharts

#### `search-filter.tsx`
- Search by title/content
- Filter by emotion
- Filter by date range
- Reset filters option

#### `protected-route.tsx`
- HOC for route protection
- Redirects to login if not authenticated
- Shows loading state

### UI Components (`components/ui/`)
- Built with shadcn/ui
- Includes: Button, Card, Input, Select, Dialog, Toast, etc.
- Fully customizable and styled

---

## 🔐 Authentication

### Auth Flow
1. User signs up with email/password
2. Firebase creates user account
3. Auth token stored in Firebase Auth
4. User automatically logged in
5. Protected routes accessible

### Auth Context
```typescript
const { user, loading } = useAuth()
```

- `user` - Current user object or null
- `loading` - Auth loading state

### Login/Signup
- Email validation
- Password minimum 6 characters
- Error handling for:
  - Email already exists
  - Wrong password
  - Invalid email
  - Network errors

### Logout
- Clears auth state
- Redirects to login page
- Clears local storage

---

## 🗄 Database Structure

### Firestore Collection: `entries`

```typescript
interface JournalEntry {
  id: string;                    // Auto-generated document ID
  userId: string;                // User's Firebase UID
  title: string;                 // Entry title
  content: string;               // Entry content/body
  emotion: EmotionType;          // Selected emotion
  date: string;                  // Date in YYYY-MM-DD format
  createdAt: number;             // Timestamp (milliseconds)
  updatedAt?: number;            // Last update timestamp
}

type EmotionType = 
  | "happy" 
  | "sad" 
  | "calm" 
  | "anxious" 
  | "angry" 
  | "neutral" 
  | "excited" 
  | "grateful";
```

### Database Operations

#### Create Entry
```typescript
await addEntry({
  userId: user.uid,
  title: "My Day",
  content: "Today was great!",
  emotion: "happy",
  date: "2025-11-06",
  createdAt: Date.now()
});
```

#### Read Entries
```typescript
const entries = await getEntries(user.uid);
// Returns entries sorted by createdAt (newest first)
```

#### Update Entry
```typescript
await updateEntry(entryId, {
  title: "Updated Title",
  content: "Updated content",
  emotion: "calm",
  updatedAt: Date.now()
});
```

#### Delete Entry
```typescript
await deleteEntry(entryId);
```

---

## 🎨 UI/UX Design

### Color Scheme

#### Primary Colors
- **Blue**: `#60A5FA` (from-blue-500)
- **Purple**: `#A78BFA` (from-purple-500)
- **Pink**: `#FBCFE8` (from-pink-500)

#### Background Gradients
```css
background: linear-gradient(to bottom right, #EFF6FF, #FAF5FF, #FCE7F3);
```

#### Emotion Colors
| Emotion | Gradient | Emoji |
|---------|----------|-------|
| Happy | Yellow → Orange | 😊 |
| Sad | Blue → Cyan | 😢 |
| Calm | Green → Emerald | 😌 |
| Anxious | Pink → Rose | 😰 |
| Angry | Red → Pink | 😠 |
| Neutral | Gray → Slate | 😐 |
| Excited | Orange → Amber | 🤩 |
| Grateful | Emerald → Teal | 🙏 |

### Animations

#### Custom Keyframes
```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes glow {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

#### Hover Effects
- Card lift on hover: `hover:-translate-y-2`
- Scale animations: `hover:scale-105`
- Shadow effects: `hover:shadow-2xl`
- Gradient transitions

### Responsive Design
- Mobile-first approach
- Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px)
- Collapsible navigation menu
- Flexible grid layouts

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Firebase Connection Error
**Problem:** "Firebase not initialized" or "Invalid API key"

**Solution:**
- Check `.env.local` file exists
- Verify all environment variables are set
- Restart dev server after changing env vars
- Check Firebase console for correct config

#### 2. Build Errors
**Problem:** Build fails with Tailwind CSS errors

**Solution:**
```bash
# Clear cache and rebuild
Remove-Item -Path ".next" -Recurse -Force
pnpm install
pnpm build
```

#### 3. Authentication Not Working
**Problem:** Users can't log in

**Solution:**
- Enable Email/Password in Firebase Console
- Check Firestore security rules
- Verify Firebase config in `.env.local`
- Check browser console for errors

#### 4. Entries Not Showing
**Problem:** Dashboard is empty

**Solution:**
- Check Firestore security rules allow read
- Verify userId matches authenticated user
- Check browser console for errors
- Try creating a new entry

#### 5. Composite Index Error
**Problem:** "The query requires an index"

**Solution:**
- Current implementation uses client-side sorting to avoid this
- If still occurring, click the link in error message to create index

#### 6. Deployment Issues
**Problem:** App works locally but not in production

**Solution:**
- Add all environment variables to hosting platform
- Check build logs for errors
- Verify Firebase rules allow access from production domain
- Clear browser cache

### Debug Mode
Enable verbose logging:
```typescript
// In lib/firebase.ts
console.log('Firebase initialized:', app.name);
```

### Getting Help
- Check Firebase Console logs
- Review browser console errors
- Check Next.js build output
- Review Vercel/Netlify deployment logs

---

## 📝 Additional Notes

### Performance Optimization
- Static page generation for landing page
- Dynamic imports for heavy components
- Image optimization with Next.js Image
- Lazy loading for charts
- Client-side caching with React Context

### Security Best Practices
- Firebase security rules restrict data access
- Environment variables for sensitive data
- Client-side auth state management
- HTTPS only in production
- No API keys in client code (using Firebase SDK)

### Accessibility
- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Focus states on interactive elements
- Color contrast ratios meet WCAG standards

### Future Enhancements
- [ ] Add export entries feature (PDF/JSON)
- [ ] Email notifications for reminders
- [ ] Dark mode toggle
- [ ] Multiple journal support
- [ ] Tags/categories for entries
- [ ] Rich text editor
- [ ] Image uploads
- [ ] Sharing entries (private links)
- [ ] Mobile app (React Native)
- [ ] AI mood insights

---

## 📞 Support & Contact

### Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Recharts Documentation](https://recharts.org/)

### Project Information
- **Version:** 1.0.0
- **License:** MIT
- **Build Date:** November 6, 2025
- **Next.js Version:** 16.0.0
- **React Version:** 19.2.0

---

## 🎉 Conclusion

MindMate is now ready for deployment! The application is fully built, optimized, and production-ready. Follow the deployment section to get it live on your preferred hosting platform.

**Happy Journaling! 🧠✨**

---

*Last Updated: November 6, 2025*
