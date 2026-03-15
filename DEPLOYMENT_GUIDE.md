# Complete Deployment Guide - Netlify + GitHub

## What You'll Have After This:

✅ Your website LIVE on the internet
✅ Free HTTPS/SSL certificate
✅ Global CDN (fast loading worldwide)
✅ Auto-deployment (push code → auto-deploy)
✅ Free hosting (no monthly bill)

---

## Prerequisites Checklist

Before you start, make sure you have:

- [ ] GitHub account (free at github.com)
- [ ] Netlify account (free at netlify.com)
- [ ] Git installed on your computer
- [ ] Google Forms created (contact & admission)
- [ ] Cloudinary account (for PDFs & images)
- [ ] All files updated with Cloudinary URLs

---

## Part 1: Setup Git & GitHub (15 minutes)

### **Step 1.1: Install Git (if not already installed)**

```bash
# Check if git is installed
git --version

# If not installed:
# Mac: brew install git
# Windows: https://git-scm.com/download/win
```

### **Step 1.2: Configure Git (First time only)**

```bash
# Set your name (use your real name)
git config --global user.name "Your Name"

# Set your email (use your GitHub email)
git config --global user.email "your-email@example.com"

# Verify it worked
git config --global user.name
git config --global user.email
```

### **Step 1.3: Create GitHub Repository**

1. Go to: https://github.com/new
2. **Repository name:** `school-website`
3. **Description:** (optional) `Narayanleela School Website`
4. **Public** or **Private** (your choice)
5. **Uncheck** "Add a README file" (we already have files)
6. Click **"Create repository"**

7. **Copy the repository URL** - looks like:
   ```
   https://github.com/YOUR_USERNAME/school-website.git
   ```

### **Step 1.4: Initialize Local Git Repository**

Open Terminal/Command Prompt and run:

```bash
# Navigate to your project folder
cd "/Users/ram.pramod/Narayanleela school website"

# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - School website template"

# Add remote repository (replace with YOUR URL from Step 1.3)
git remote add origin https://github.com/YOUR_USERNAME/school-website.git

# Rename branch to main (GitHub standard)
git branch -M main

# Push to GitHub
git push -u origin main
```

✅ **Your code is now on GitHub!**

---

## Part 2: Deploy to Netlify (5 minutes)

### **Step 2.1: Create Netlify Account**

1. Go to: https://netlify.com
2. Click **"Sign up"**
3. Choose **"GitHub"** option (easiest)
4. Authorize Netlify to access your GitHub

### **Step 2.2: Deploy Your Website**

1. In Netlify Dashboard, click **"New site from Git"**
2. Select **"GitHub"**
3. Search for and select your `school-website` repository
4. Keep default settings:
   - **Branch to deploy:** main
   - **Build command:** (leave empty - static site)
   - **Publish directory:** ./ (or leave empty)
5. Click **"Deploy site"**

⏳ **Wait 1-2 minutes...**

✅ **Your site is LIVE!** 🎉

---

## Part 3: Get Your Live URL

After deployment, Netlify gives you a URL like:

```
https://your-school-site.netlify.app
```

**Test it:**
1. Click the URL
2. Check all pages load
3. Check all links work
4. Test navigation between pages

---

## Part 4: Fix Google Forms & Cloudinary URLs

### **Before First Deploy:**

You need to replace placeholders in your HTML:

### **Step 4.1: Update Google Forms**

**In faq-contact.html:**

Find:
```html
src="https://docs.google.com/forms/d/e/YOUR_CONTACT_FORM_ID/viewform?embedded=true"
```

Replace `YOUR_CONTACT_FORM_ID` with your actual form ID:

```html
src="https://docs.google.com/forms/d/e/1FAIpQLSd_XXXX_YYYY/viewform?embedded=true"
```

**Get your form ID:**
1. Open your Google Form
2. Click **"Share"** button
3. Click the **"<>"** (Embed) tab
4. Find the `iframe src` URL
5. Extract the ID between `/e/` and `/viewform`

**Do the same for admission.html**

### **Step 4.2: Update Cloudinary URLs**

Replace all placeholder image and PDF URLs:

```bash
# Example:
# FROM: https://placehold.co/1920x500/...
# TO: https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/.../carousel-1.jpg
```

---

## Part 5: Update & Redeploy

### **After Making Changes to Your Website:**

```bash
# Navigate to your project folder
cd "/Users/ram.pramod/Narayanleela school website"

# Check what changed
git status

# Stage all changes
git add .

# Commit with a message
git commit -m "Updated images and forms"

# Push to GitHub
git push origin main
```

⏳ **Netlify automatically deploys within 1-2 minutes!** ✨

Check your site: `https://your-school-site.netlify.app`

---

## Part 6: Custom Domain (Optional)

### **Option A: Use Free Netlify Domain**

Your site: `your-school-site.netlify.app` (already set up!)

### **Option B: Buy Custom Domain**

#### **Step 1: Buy Domain**

Go to:
- Namecheap: https://namecheap.com
- GoDaddy: https://godaddy.com
- Google Domains: https://domains.google.com

Search for: `yourschoolname.in` or `.com`

Price: ~₹500-1000/year (~$6-15)

#### **Step 2: Connect to Netlify**

1. In Netlify Dashboard → **"Domain settings"**
2. Click **"Add custom domain"**
3. Enter your domain: `yourschoolname.in`
4. Netlify will ask you to update nameservers
5. Go to your domain registrar
6. Update nameservers to Netlify's servers
7. Wait 24-48 hours for DNS to propagate

✅ Your site is now: `https://yourschoolname.in`

---

## Complete Git Commands Reference

### **First Time Setup:**
```bash
# Initialize repository
cd "/Users/ram.pramod/Narayanleela school website"
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/school-website.git
git branch -M main
git push -u origin main
```

### **Regular Updates:**
```bash
# Check status
git status

# Stage changes
git add .

# Commit
git commit -m "Your message here"

# Push
git push origin main
```

### **View History:**
```bash
# See commit history
git log

# See what changed in a file
git diff filename.html
```

---

## Deployment Checklist

### **Before Deploying:**
- [ ] All HTML files created (9 pages)
- [ ] Google Forms created (contact & admission)
- [ ] Google Form IDs added to HTML
- [ ] Cloudinary account set up
- [ ] PDF files uploaded to Cloudinary
- [ ] Image files uploaded to Cloudinary
- [ ] Cloudinary URLs updated in HTML
- [ ] All links tested locally
- [ ] Navigation works between all pages
- [ ] Forms load correctly

### **During Deployment:**
- [ ] GitHub account created
- [ ] Repository created
- [ ] Code pushed to GitHub
- [ ] Netlify account created
- [ ] Site deployed to Netlify
- [ ] Live URL working
- [ ] All pages accessible
- [ ] Google Forms embedded correctly
- [ ] Images loading from Cloudinary
- [ ] PDFs downloadable

### **After Deployment:**
- [ ] Visit live URL: `https://your-school-site.netlify.app`
- [ ] Test all navigation links
- [ ] Test Google Forms (submit a test entry)
- [ ] Test PDF downloads
- [ ] Test image loading
- [ ] Check on mobile device
- [ ] Share with others
- [ ] Monitor for 24 hours (check for errors)

---

## Troubleshooting

### **Problem: GitHub push fails**

**Solution:**
```bash
# Check remote URL
git remote -v

# If URL is wrong, update it
git remote set-url origin https://github.com/YOUR_USERNAME/school-website.git

# Try pushing again
git push origin main
```

### **Problem: Netlify deployment fails**

**Solution:**
1. Check build logs in Netlify Dashboard
2. Make sure all HTML files are valid
3. Make sure no placeholder URLs remain
4. Clear Netlify cache and redeploy

### **Problem: Google Form not showing**

**Solution:**
1. Check if form ID is correct
2. Make sure iframe src URL is complete
3. Check form sharing settings (should be public)

### **Problem: Images not loading**

**Solution:**
1. Verify Cloudinary URLs are correct
2. Check file exists in Cloudinary
3. Check internet connection
4. Clear browser cache and refresh

### **Problem: Site loading slowly**

**Solution:**
1. Images too large - compress in Cloudinary
2. Too many images - reduce quantity
3. Enable caching in Netlify settings

---

## View Your Site Statistics

In Netlify Dashboard:
- See deployment history
- View build logs
- Check site performance
- Monitor bandwidth usage
- Set up custom domain

---

## Make Updates Later

Whenever you want to update your website:

```bash
# 1. Make changes to HTML files
# (Edit in your code editor)

# 2. Push to GitHub
git add .
git commit -m "Updated [what changed]"
git push origin main

# 3. Wait 1-2 minutes
# Netlify auto-deploys! 🚀

# 4. Your live site is updated
# Visit: https://your-school-site.netlify.app
```

---

## Quick Reference - All URLs You'll Need

| Service | URL | Status |
|---------|-----|--------|
| **GitHub** | https://github.com | ✓ Create account |
| **Netlify** | https://netlify.com | ✓ Create account |
| **Cloudinary** | https://cloudinary.com | ✓ Create account |
| **Google Forms** | https://forms.google.com | ✓ Create forms |
| **Your Live Site** | https://your-school-site.netlify.app | (After deploy) |
| **Netlify Dashboard** | https://app.netlify.com | (After login) |
| **GitHub Dashboard** | https://github.com/dashboard | (After login) |

---

## Full Timeline

```
Day 1:
- Install Git
- Create GitHub account
- Create GitHub repository
- Push code to GitHub
- Create Netlify account
- Deploy to Netlify
- Get live URL ✅

Day 2:
- Create Google Forms
- Update HTML with form IDs
- Upload files to Cloudinary
- Update HTML with Cloudinary URLs
- Push updates to GitHub
- Auto-deploy to Netlify ✅

Day 3+:
- Monitor live site
- Make updates as needed
- Push updates (auto-deploy)
- Share website with others ✅
```

---

## Final Checklist Before Going Live

- [ ] All pages load without errors
- [ ] Navigation works between all pages
- [ ] Google Forms embedded and working
- [ ] Images display correctly from Cloudinary
- [ ] PDFs download from Cloudinary
- [ ] Links to social media work
- [ ] Contact information is correct
- [ ] Mobile view looks good
- [ ] Performance is acceptable (<3 seconds load)
- [ ] No 404 errors
- [ ] Forms receive submissions
- [ ] Site is HTTPS (secure)

---

## Support & Help

### **Git Help:**
- https://git-scm.com/doc

### **Netlify Help:**
- https://docs.netlify.com

### **GitHub Help:**
- https://docs.github.com

### **Common Issues:**
- Netlify Status: https://status.netlify.com
- GitHub Status: https://www.githubstatus.com

---

## You Did It! 🎉

Your school website is now:
- ✅ Live on the internet
- ✅ Accessible from anywhere
- ✅ Automatically updated when you push code
- ✅ Free to host
- ✅ Professional and secure (HTTPS)

**Share your website URL with:**
- Parents
- Students
- Teachers
- Local community
- Social media

---

## What's Next?

1. Monitor your live site for a week
2. Gather feedback from users
3. Fix any issues that arise
4. Plan future enhancements:
   - Student portal
   - Payment integration
   - Email notifications
   - Online examination system

**Your website is now a strong foundation for your school!** 📚🎓
