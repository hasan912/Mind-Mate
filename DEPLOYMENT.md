# 🚀 Deployment Guide - MindMate

## Quick Deployment to Vercel (Recommended)

### Prerequisites
✅ Build successful (you already did `pnpm run build`)  
✅ Firebase project set up  
✅ GitHub account  
✅ Vercel account (free tier works!)

---

## Step-by-Step Deployment

### 1️⃣ Push Code to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Production ready - MindMate app"

# Create new repository on GitHub
# Then connect and push:
git remote add origin https://github.com/YOUR_USERNAME/mindmate.git
git branch -M main
git push -u origin main
```

---

### 2️⃣ Deploy to Vercel

#### Option A: Using Vercel Dashboard

1. **Go to [Vercel](https://vercel.com)**
2. **Sign in with GitHub**
3. **Click "Add New..." → "Project"**
4. **Import your GitHub repository**
5. **Configure Project:**
   - Framework Preset: **Next.js**
   - Root Directory: `./`
   - Build Command: `pnpm build` (auto-detected)
   - Output Directory: `.next` (auto-detected)

6. **Add Environment Variables:**
   Click "Environment Variables" and add:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY = your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN = your_domain.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID = your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET = your_bucket.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID = your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID = your_app_id
   ```

7. **Click "Deploy"**

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - What's your project name? mindmate
# - In which directory? ./
# - Want to override settings? No

# Add environment variables
vercel env add NEXT_PUBLIC_FIREBASE_API_KEY
vercel env add NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
vercel env add NEXT_PUBLIC_FIREBASE_PROJECT_ID
vercel env add NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
vercel env add NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
vercel env add NEXT_PUBLIC_FIREBASE_APP_ID

# Deploy to production
vercel --prod
```

---

### 3️⃣ Configure Firebase for Production

1. **Go to Firebase Console**
2. **Authentication → Settings → Authorized Domains**
3. **Add your Vercel domain:**
   - `your-app.vercel.app`
   - Or your custom domain

4. **Test your deployment:**
   - Open your Vercel URL
   - Try signing up
   - Create a journal entry
   - Check all features work

---

## 🌐 Alternative Deployment Options

### Netlify

```bash
# Build the project
pnpm build

# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod

# Set environment variables in Netlify dashboard
```

### AWS Amplify

1. **Connect GitHub repository**
2. **Set build settings:**
   - Build command: `pnpm build`
   - Publish directory: `.next`
3. **Add environment variables**
4. **Deploy**

### Docker Deployment

```bash
# Build Docker image
docker build -t mindmate .

# Run container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_FIREBASE_API_KEY=your_key \
  -e NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain \
  -e NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project \
  -e NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket \
  -e NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender \
  -e NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id \
  mindmate
```

---

## ✅ Post-Deployment Checklist

After deployment, verify:

- [ ] Homepage loads correctly
- [ ] Signup creates new user
- [ ] Login works with created account
- [ ] Dashboard shows empty state
- [ ] Can create new journal entry
- [ ] Entry appears in dashboard
- [ ] Can edit entry
- [ ] Can delete entry
- [ ] Search and filters work
- [ ] Mood statistics page loads
- [ ] Charts display correctly
- [ ] Profile page works
- [ ] Can update email
- [ ] Can change password
- [ ] Logout works
- [ ] Mobile responsive design works
- [ ] All animations smooth

---

## 🐛 Common Deployment Issues

### Issue: Environment Variables Not Working
**Solution:** 
- Redeploy after adding variables
- Make sure all variables start with `NEXT_PUBLIC_`
- Check for typos in variable names

### Issue: Firebase Auth Not Working
**Solution:**
- Add your production domain to Firebase authorized domains
- Check Firebase console for errors
- Verify all Firebase environment variables are correct

### Issue: Build Fails on Vercel
**Solution:**
```bash
# Test build locally first
pnpm build

# If successful, check Vercel build logs
# Common fixes:
# - Clear Vercel cache and redeploy
# - Check Node.js version matches (18+)
# - Verify all dependencies are in package.json
```

### Issue: 404 on Routes
**Solution:**
- Next.js App Router handles routes automatically
- Make sure all pages are in `app/` directory
- Check Vercel configuration for rewrites

### Issue: Slow Loading
**Solution:**
- Enable Vercel Analytics
- Check for large bundles
- Use Next.js Image component for images
- Enable edge caching

---

## 🔒 Security Checklist

Before going live:

- [ ] `.env.local` NOT committed to git (in `.gitignore`)
- [ ] Firebase security rules configured
- [ ] HTTPS enabled (automatic on Vercel)
- [ ] Firebase Auth domains restricted
- [ ] Firestore rules restrict access to user's own data
- [ ] No API keys exposed in client code
- [ ] Content Security Policy headers set (optional)

---

## 📊 Monitoring & Analytics

### Add Vercel Analytics
```bash
pnpm add @vercel/analytics

# In app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### Firebase Analytics
Already set up with Firebase SDK - check Firebase console for user analytics.

---

## 🎯 Custom Domain (Optional)

### Add Custom Domain to Vercel

1. **Go to Project Settings → Domains**
2. **Add your domain** (e.g., `mindmate.com`)
3. **Update DNS records** at your domain provider:
   - Add CNAME record pointing to `cname.vercel-dns.com`
4. **Wait for DNS propagation** (up to 48 hours)
5. **SSL certificate** automatically provisioned
6. **Add domain to Firebase** authorized domains

---

## 📈 Performance Optimization

### Already Optimized
- ✅ Static page generation
- ✅ Turbopack for fast builds
- ✅ Code splitting
- ✅ Image optimization

### Additional Optimizations
```typescript
// Enable Vercel Speed Insights
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
```

---

## 🔄 Continuous Deployment

### Auto-Deploy on Git Push

Vercel automatically deploys:
- **Production:** Deploys on push to `main` branch
- **Preview:** Deploys on push to other branches
- **Pull Requests:** Creates preview deployments

### Disable Auto-Deploy
In Vercel project settings → Git → Production Branch: Set to "none" if you want manual deployments only.

---

## 📞 Support

### Vercel Support
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js on Vercel](https://vercel.com/docs/frameworks/nextjs)

### Firebase Support
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Console](https://console.firebase.google.com/)

---

## 🎉 Congratulations!

Your MindMate app is now live! 🚀

**Next Steps:**
1. Share the URL with users
2. Monitor performance with Vercel Analytics
3. Check Firebase usage
4. Gather user feedback
5. Plan future features

---

**Deployment Date:** November 6, 2025  
**Status:** ✅ Production Ready  
**Platform:** Vercel (Recommended)

---

*Need help? Check DOCUMENTATION.md for detailed troubleshooting!*
