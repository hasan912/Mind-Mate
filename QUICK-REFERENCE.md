# 🚀 Quick Reference Guide - MindMate

## 📦 Commands

```bash
# Development
pnpm dev              # Start dev server (http://localhost:3000)
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint

# Package Management
pnpm install          # Install dependencies
pnpm add [package]    # Add new package
pnpm remove [package] # Remove package
pnpm update           # Update all packages

# Git
git add .
git commit -m "message"
git push origin main

# Deployment
vercel                # Deploy to Vercel
vercel --prod         # Deploy to production
```

---

## 📂 Key Files

```
d:\code\
├── app/
│   ├── globals.css                   # Global styles, Tailwind config, animations
│   ├── layout.tsx                    # Root layout, providers
│   ├── page.tsx                      # Landing page
│   ├── dashboard/page.tsx            # Main dashboard
│   ├── add-entry/page.tsx            # Create entry
│   └── edit/[id]/page.tsx            # Edit entry
├── components/
│   ├── auth-context.tsx              # Auth state management
│   ├── entry-card.tsx                # Entry display card
│   ├── entry-form.tsx                # Entry creation/edit form
│   ├── navigation.tsx                # Top nav bar
│   └── protected-route.tsx           # Route protection
├── lib/
│   ├── firebase.ts                   # Firebase config
│   ├── firestore-utils.ts            # Database operations
│   └── types.ts                      # TypeScript types
├── .env.local                        # Environment variables (DO NOT COMMIT)
├── .env.example                      # Environment template
├── README.md                         # Quick overview
├── DOCUMENTATION.md                  # Complete documentation
└── DEPLOYMENT.md                     # Deployment guide
```

---

## 🔑 Environment Variables

```env
# .env.local (create this file)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Get from: Firebase Console → Project Settings → Your apps → Web

---

## 🔥 Firebase Setup (Quick)

1. Create project: https://console.firebase.google.com/
2. Enable Authentication → Email/Password
3. Create Firestore Database
4. Copy config to `.env.local`
5. Set security rules:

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

---

## 🗺 Routes

| Path | Component | Auth | Description |
|------|-----------|------|-------------|
| `/` | `app/page.tsx` | ❌ | Landing page |
| `/signup` | `app/signup/page.tsx` | ❌ | Registration |
| `/login` | `app/login/page.tsx` | ❌ | Login |
| `/dashboard` | `app/dashboard/page.tsx` | ✅ | Entries list |
| `/add-entry` | `app/add-entry/page.tsx` | ✅ | Create entry |
| `/edit/[id]` | `app/edit/[id]/page.tsx` | ✅ | Edit entry |
| `/mood-stats` | `app/mood-stats/page.tsx` | ✅ | Statistics |
| `/profile` | `app/profile/page.tsx` | ✅ | User profile |

---

## 📊 Database Structure

```typescript
// Firestore Collection: entries
{
  id: string;              // Auto-generated
  userId: string;          // Firebase Auth UID
  title: string;           // Entry title
  content: string;         // Entry body
  emotion: EmotionType;    // Selected emotion
  date: string;            // YYYY-MM-DD
  createdAt: number;       // Timestamp
  updatedAt?: number;      // Last update
}

// 8 Emotion Types
type EmotionType = 
  | "happy" | "sad" | "calm" | "anxious" 
  | "angry" | "neutral" | "excited" | "grateful"
```

---

## 🎨 Colors & Gradients

```css
/* Primary Gradients */
from-blue-500 via-purple-500 to-pink-500

/* Emotion Colors */
Happy:    from-yellow-400 to-orange-400   😊
Sad:      from-blue-400 to-cyan-400       😢
Calm:     from-green-400 to-emerald-400   😌
Anxious:  from-pink-400 to-rose-400       😰
Angry:    from-red-400 to-pink-400        😠
Neutral:  from-gray-400 to-slate-400      😐
Excited:  from-orange-400 to-amber-400    🤩
Grateful: from-emerald-400 to-teal-400    🙏
```

---

## 🔧 Common Tasks

### Add New Page
```typescript
// 1. Create file: app/new-page/page.tsx
export default function NewPage() {
  return <div>New Page</div>
}

// 2. Add to navigation.tsx if needed
// 3. Add protection if auth required
import { ProtectedRoute } from "@/components/protected-route"

export default function NewPage() {
  return (
    <ProtectedRoute>
      <div>Protected Content</div>
    </ProtectedRoute>
  )
}
```

### Add Database Operation
```typescript
// In lib/firestore-utils.ts
import { collection, addDoc } from "firebase/firestore"
import { db } from "./firebase"

export async function addNewData(data: any) {
  const docRef = await addDoc(collection(db, "collectionName"), data)
  return docRef.id
}
```

### Add Component
```typescript
// In components/my-component.tsx
export default function MyComponent() {
  return <div>Component</div>
}

// Use in page
import MyComponent from "@/components/my-component"
```

---

## 🐛 Troubleshooting

### Dev Server Won't Start
```bash
# Kill node processes
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force

# Clear cache
Remove-Item -Path ".next" -Recurse -Force

# Restart
pnpm dev
```

### Build Fails
```bash
# Clean install
Remove-Item -Path "node_modules" -Recurse -Force
Remove-Item -Path ".next" -Recurse -Force
pnpm install
pnpm build
```

### Firebase Errors
- Check `.env.local` exists and has all variables
- Verify Firebase config in console
- Check security rules
- Restart dev server after env changes

### Styles Not Updating
```bash
# Hard refresh browser
Ctrl + Shift + R

# Clear Next.js cache
Remove-Item -Path ".next" -Recurse -Force
pnpm dev
```

---

## 📦 Adding Packages

```bash
# UI Components
pnpm add @radix-ui/react-dialog
pnpm add class-variance-authority
pnpm add clsx tailwind-merge

# Utilities
pnpm add date-fns
pnpm add zod
pnpm add react-hook-form

# Icons
pnpm add lucide-react

# Charts
pnpm add recharts
```

---

## 🔒 Security Checklist

- [ ] `.env.local` in `.gitignore`
- [ ] Firebase security rules set
- [ ] Environment variables on hosting platform
- [ ] No hardcoded API keys
- [ ] User data isolated by userId
- [ ] Protected routes use auth check
- [ ] HTTPS enabled in production

---

## 🚀 Deployment Quick Steps

1. **Build:** `pnpm build`
2. **Push:** `git push origin main`
3. **Deploy:** Connect repo to Vercel
4. **Env Vars:** Add to Vercel dashboard
5. **Test:** Visit production URL

---

## 📞 Important Links

- **Firebase Console:** https://console.firebase.google.com/
- **Vercel Dashboard:** https://vercel.com/dashboard
- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind Docs:** https://tailwindcss.com/docs

---

## 🎯 Testing Checklist

- [ ] Signup new user
- [ ] Login existing user
- [ ] Create journal entry
- [ ] Edit entry
- [ ] Delete entry
- [ ] Search works
- [ ] Filters work
- [ ] Charts display
- [ ] Profile updates
- [ ] Logout works
- [ ] Mobile responsive

---

## 💡 Pro Tips

1. **Always restart dev server** after changing `.env.local`
2. **Use TypeScript types** for better development experience
3. **Check browser console** for errors
4. **Test on mobile** using browser dev tools
5. **Monitor Firebase usage** in console
6. **Keep dependencies updated** regularly
7. **Use git branches** for new features
8. **Test build locally** before deploying

---

**Quick Help:**
- See full docs: `DOCUMENTATION.md`
- Deployment help: `DEPLOYMENT.md`
- Version history: `CHANGELOG.md`

---

*Last Updated: November 6, 2025*
