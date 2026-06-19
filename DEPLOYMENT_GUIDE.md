# 🚀 GitHub Pages Deployment Guide

Follow these exact steps to deploy the Retail Billing PWA on GitHub Pages in 5 minutes.

---

## Step 1: Create a GitHub Account
If you don't have one:
1. Go to https://github.com/signup
2. Create account (free)
3. Verify your email

---

## Step 2: Create a New Repository

### Via Web (Easiest)
1. Go to https://github.com/new
2. **Repository name:** `retail-billing` (or any name)
3. **Description:** "Offline-first retail billing and inventory PWA"
4. **Public** (required for free GitHub Pages)
5. Skip "Add README"
6. Click **Create Repository**

You'll see the repo setup instructions. **Copy the HTTPS URL** (looks like: `https://github.com/yourusername/retail-billing.git`)

---

## Step 3: Upload Files to GitHub

### Option A: Using Git (Command Line - Recommended)

**Install Git if needed:**
- Windows: https://git-scm.com/download/win
- Mac: `brew install git`
- Linux: `sudo apt install git`

**Then run these commands:**

```bash
# Navigate to a folder where you want to store the project
cd ~/Projects

# Clone the empty repository
git clone https://github.com/yourusername/retail-billing.git
cd retail-billing

# Copy the three files here:
# - index.html
# - sw.js
# - manifest.json
# (Use file explorer to drag and drop files, or copy command)

# Add files to git
git add .

# Commit with a message
git commit -m "Initial commit: Retail billing PWA"

# Push to GitHub
git push origin main
```

**Done!** Files are now on GitHub.

### Option B: Using GitHub Web Interface (No Git Required)

1. Go to your repository: `https://github.com/yourusername/retail-billing`
2. Click **Add file → Upload files**
3. Drag & drop these three files:
   - `index.html`
   - `sw.js`
   - `manifest.json`
4. Scroll down, click **Commit changes**
5. Write message: "Initial commit: Retail billing PWA"
6. Click **Commit**

**Done!**

---

## Step 4: Enable GitHub Pages

### In Your Repository:
1. Click **Settings** (top-right gear icon)
2. Scroll left sidebar → Click **Pages**
3. Under **Source**, select:
   - **Deploy from a branch**
   - Branch: **main** (or **master**)
   - Folder: **/ (root)**
4. Click **Save**

GitHub will now build your site. **Wait 1-2 minutes** ⏳

### You'll see:
> "Your site is live at: https://yourusername.github.io/retail-billing/"

---

## Step 5: Visit Your Live App

1. Open this URL in a browser:
   ```
   https://yourusername.github.io/retail-billing/
   ```

2. The app loads instantly ✅

3. Grant permissions if prompted (for offline support)

---

## Step 6: Install on Phone

### Android (Chrome)
1. Open the app URL on your phone
2. Tap **⋮** (menu) at bottom-right
3. Tap **Install app**
4. Tap **Install**
5. App icon appears on home screen

### iPhone/iPad (Safari)
1. Open the app URL on your phone
2. Tap **Share** (box icon at bottom)
3. Tap **Add to Home Screen**
4. Tap **Add**
5. App icon appears on home screen

---

## Step 7: Test Offline

1. Installed app is now on home screen
2. Close all browser tabs
3. Turn on **Airplane Mode**
4. Tap app icon
5. App works perfectly offline ✅

---

## 🎉 You're Live!

Your billing app is now:
- ✅ Hosted on GitHub (free)
- ✅ Accessible 24/7 via HTTPS
- ✅ Installable as an app
- ✅ Works completely offline

---

## Making Updates

### Pushing Code Changes

After editing files locally:

```bash
cd ~/Projects/retail-billing
git add .
git commit -m "Updated product prices"
git push origin main
```

Site updates in 30 seconds to 2 minutes.

### Or use GitHub Web:
1. Click any file in repo
2. Click ✏️ (Edit button)
3. Make changes
4. Scroll down → Click **Commit changes**

---

## 📊 Checking Deployment Status

In your repo:
- Go to **Actions** tab (top menu)
- Watch build progress
- Green ✅ = deployed successfully
- Red ❌ = check error message

---

## 🔗 Share Your App

Give people this link:
```
https://yourusername.github.io/retail-billing/
```

They can:
- Use in browser anytime
- Install as an app
- Use offline immediately

---

## 💾 Custom Domain (Optional)

Want your own domain instead of github.io?

1. Buy domain: GoDaddy, Namecheap, Google Domains (~$12/year)
2. In **Settings → Pages → Custom Domain**
3. Enter your domain
4. Follow DNS setup instructions

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Files not showing up | Wait 2-3 minutes, refresh browser cache (Ctrl+Shift+R) |
| 404 error on app | Check: Files in main branch root, manifest.json present |
| App won't install | HTTPS required (automatic on GitHub Pages) |
| Service Worker not caching | Reload page once online, then go offline |

---

## Next Steps

1. **Add your products & categories** via the app
2. **Test billing transaction** end-to-end
3. **Export data backup** (JSON) for safety
4. **Invite team members** to use the app
5. **(Optional) Customize colors** in `index.html` CSS

---

## Quick Reference

| URL | Purpose |
|-----|---------|
| `https://github.com/yourusername/retail-billing` | Repository |
| `https://yourusername.github.io/retail-billing` | Live App |
| `https://yourusername.github.io/retail-billing/index.html` | Main Page (explicit) |

---

## Support

**GitHub Pages Documentation:** https://docs.github.com/en/pages

**Any deployment issues?**
- Check repo is **Public** (not Private)
- Verify **Pages enabled** in Settings
- Try **Hard refresh** browser (Ctrl+Shift+R)
- Check **Actions tab** for build errors

---

**Happy billing! 🎉**
