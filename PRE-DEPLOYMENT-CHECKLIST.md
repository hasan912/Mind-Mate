# ✅ Pre-Deployment Checklist - MindMate

Use this checklist before deploying to production to ensure everything is ready.

---

## 🔧 Development Setup

- [x] Node.js 18+ installed
- [x] pnpm package manager installed
- [x] All dependencies installed (`pnpm install`)
- [x] Project builds successfully (`pnpm build`)
- [x] Dev server runs without errors (`pnpm dev`)
- [ ] All console warnings resolved (optional)

---

## 🔥 Firebase Configuration

### Firebase Project
- [ ] Firebase project created
- [ ] Project name set (e.g., "MindMate")
- [ ] Billing plan selected (Spark/free is fine)

### Authentication
- [ ] Firebase Authentication enabled
- [ ] Email/Password provider enabled
- [ ] Authorized domains list reviewed

### Firestore Database
- [ ] Firestore database created
- [ ] Region selected (close to target users)
- [ ] Security rules configured:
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
- [ ] Rules tested (optional but recommended)

### Firebase Config
- [ ] Firebase config copied from console
- [ ] All 6 environment variables noted down:
  - [ ] `NEXT_PUBLIC_FIREBASE_API_KEY`
  - [ ] `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
  - [ ] `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
  - [ ] `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
  - [ ] `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
  - [ ] `NEXT_PUBLIC_FIREBASE_APP_ID`

---

## 📁 Project Files

### Environment Files
- [x] `.env.example` exists (template file)
- [ ] `.env.local` created with real values
- [x] `.env.local` in `.gitignore`
- [ ] Environment variables tested locally

### Documentation
- [x] `README.md` created
- [x] `DOCUMENTATION.md` created (comprehensive)
- [x] `DEPLOYMENT.md` created (deployment guide)
- [x] `QUICK-REFERENCE.md` created (quick help)
- [x] `CHANGELOG.md` created (version history)
- [x] `.env.example` created (template)

### Code Quality
- [x] TypeScript types defined
- [x] No console.log in production code (or minimal)
- [x] All components properly exported
- [x] No unused imports (run `pnpm lint`)
- [x] Proper error handling implemented

---

## 🔒 Security

- [x] `.env.local` NOT committed to git
- [x] `.gitignore` configured properly
- [ ] Firebase security rules protect user data
- [x] No hardcoded API keys in code
- [x] User authentication required for protected routes
- [x] User data isolated by userId
- [ ] HTTPS will be enabled in production (automatic on Vercel)

---

## 🎨 UI/UX Testing

### Desktop Testing
- [ ] Landing page displays correctly
- [ ] Signup form works
- [ ] Login form works
- [ ] Dashboard loads with entries
- [ ] Create entry works
- [ ] Edit entry works
- [ ] Delete entry works (with confirmation)
- [ ] Search functionality works
- [ ] Filter by emotion works
- [ ] Filter by date works
- [ ] Mood statistics page loads
- [ ] Charts display correctly
- [ ] Profile page accessible
- [ ] Email update works
- [ ] Password update works
- [ ] Logout works
- [ ] All animations smooth
- [ ] All hover effects work
- [ ] No broken images
- [ ] No layout shifts

### Mobile Testing (Responsive)
- [ ] Test on mobile viewport (375px width)
- [ ] Navigation menu toggles
- [ ] Forms usable on mobile
- [ ] Cards stack properly
- [ ] Touch targets large enough
- [ ] Charts responsive
- [ ] No horizontal scroll
- [ ] Text readable without zoom

### Browser Testing
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari (if available)
- [ ] Mobile browsers

---

## 📦 Build Process

- [x] `pnpm build` runs successfully
- [x] No build errors
- [ ] Build warnings reviewed (can ignore Tailwind CSS notices)
- [x] All pages generated:
  - [x] `/` (Landing)
  - [x] `/signup`
  - [x] `/login`
  - [x] `/dashboard`
  - [x] `/add-entry`
  - [x] `/edit/[id]` (dynamic)
  - [x] `/mood-stats`
  - [x] `/profile`
- [x] Production build size acceptable (< 5MB)

---

## 🧪 Functionality Testing

### Authentication Flow
- [ ] New user can sign up
- [ ] Error shown for invalid email
- [ ] Error shown for weak password
- [ ] Error shown for mismatched passwords
- [ ] Existing user can login
- [ ] Error shown for wrong password
- [ ] Error shown for non-existent email
- [ ] User stays logged in after refresh
- [ ] Logout clears session
- [ ] Redirects work (login → dashboard)

### Journal Entry Management
- [ ] Can create new entry
- [ ] All 8 emotions selectable
- [ ] Entry appears in dashboard immediately
- [ ] Can edit existing entry
- [ ] Changes saved correctly
- [ ] Can delete entry
- [ ] Deleted entry removed from dashboard
- [ ] Empty state shows when no entries
- [ ] Entries sorted by date (newest first)

### Search & Filter
- [ ] Search by title works
- [ ] Search by content works
- [ ] Filter by emotion works
- [ ] Filter by date works
- [ ] Multiple filters can combine
- [ ] Reset filters button works
- [ ] No entries message when no results

### Statistics
- [ ] Mood statistics page loads
- [ ] Emotion breakdown shows percentages
- [ ] Bar chart displays
- [ ] Pie chart displays
- [ ] Toggle between charts works
- [ ] Charts update when data changes
- [ ] No data message when empty

### Profile Management
- [ ] Profile page loads
- [ ] Email displayed correctly
- [ ] Can update email
- [ ] Can change password
- [ ] Success messages show
- [ ] Error messages show for invalid input
- [ ] Changes persist after logout/login

---

## 🚀 Deployment Preparation

### Version Control
- [ ] Git repository initialized
- [ ] All files committed
- [ ] Repository pushed to GitHub
- [ ] `.gitignore` working (no `.env.local` in repo)
- [ ] Meaningful commit messages

### Hosting Platform (Vercel)
- [ ] Vercel account created
- [ ] GitHub connected to Vercel
- [ ] Repository ready to import

### Environment Variables for Production
- [ ] All 6 Firebase variables ready to add
- [ ] Variables start with `NEXT_PUBLIC_`
- [ ] No typos in variable names
- [ ] Values are from Firebase console

### Firebase Production Setup
- [ ] Production domain will be added to authorized domains (after deployment)
- [ ] Firebase quotas checked (Spark plan limits)
- [ ] Billing alerts set (if needed)

---

## 📊 Monitoring Setup (Optional)

- [ ] Vercel Analytics planned
- [ ] Firebase Analytics enabled
- [ ] Error tracking considered (Sentry)
- [ ] Performance monitoring planned

---

## 📝 Final Checks

### Documentation
- [x] README.md complete
- [x] Installation steps clear
- [x] Deployment guide available
- [x] Environment variables documented
- [x] Troubleshooting section included

### Code
- [ ] No TODO comments left (or tracked)
- [ ] No debug code left
- [ ] Console.logs removed or minimal
- [ ] Error boundaries in place (optional)

### Content
- [ ] App name correct everywhere
- [ ] No placeholder text
- [ ] All links work
- [ ] Contact info updated (if any)

### Performance
- [ ] Page load under 3 seconds
- [ ] Images optimized
- [ ] No unnecessary dependencies
- [ ] Bundle size reasonable

---

## 🎯 Post-Deployment

After deploying, verify:

- [ ] Production URL accessible
- [ ] HTTPS enabled (automatic)
- [ ] Can sign up new user
- [ ] Can login
- [ ] Can create/edit/delete entries
- [ ] All features work in production
- [ ] Mobile responsive in production
- [ ] Firebase authorized domains updated
- [ ] Environment variables working
- [ ] No console errors in production

---

## 🆘 Support Resources

If issues arise:

1. Check `DOCUMENTATION.md` → Troubleshooting section
2. Review Firebase Console logs
3. Check Vercel deployment logs
4. Review browser console errors
5. Test locally with `pnpm build && pnpm start`

---

## ✅ Ready to Deploy?

If all items above are checked:

```bash
# Final build test
pnpm build

# Commit everything
git add .
git commit -m "Production ready v1.0.0"
git push origin main

# Deploy to Vercel (follow DEPLOYMENT.md)
```

---

## 📋 Deployment Day Checklist

**Morning of deployment:**
- [ ] Final build successful
- [ ] All tests passing
- [ ] Backup current code
- [ ] Firebase project ready
- [ ] Hosting account ready

**During deployment:**
- [ ] Push to GitHub
- [ ] Import to Vercel
- [ ] Add environment variables
- [ ] Deploy
- [ ] Wait for build to complete

**After deployment:**
- [ ] Test production URL
- [ ] Add domain to Firebase
- [ ] Test all features
- [ ] Monitor for errors
- [ ] Announce launch! 🎉

---

**Deployment Status:**
- Build: ✅ Successful (November 6, 2025)
- Documentation: ✅ Complete
- Firebase: ⏳ Pending setup
- Deployment: ⏳ Ready to deploy

---

**Good luck with your deployment! 🚀**

*Save this file and check items as you complete them.*
