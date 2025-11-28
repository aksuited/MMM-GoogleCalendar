# 🎯 GitHub Sync Instructions for MMM-GoogleCalendar-Enhanced

Your MMM-GoogleCalendar-Enhanced folder is **ready to sync to GitHub**. Here's how:

---

## ⚡ Quick Start (5 Minutes)

### 1. Install Git (if needed)
- Download: https://git-scm.com/download/win
- Run installer, accept defaults
- Restart your terminal

### 2. Check Git Installation
```powershell
git --version
```

### 3. Configure Git (First Time Only)
```powershell
git config --global user.name "Your Name"
git config --global user.email "your-email@gmail.com"
```

### 4. Navigate to Folder
```powershell
cd C:\MMM-GoogleCalendar-Enhanced
```

### 5. Sync to GitHub
```powershell
# Initialize and commit
git init
git add .
git commit -m "Initial commit: MMM-GoogleCalendar Enhanced with full write access"

# Set up GitHub (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
git branch -M main
git push -u origin main
```

When prompted, enter your GitHub credentials.

---

## 📋 What You Need

1. **Git** - Version control software
   - Download: https://git-scm.com/download/win
   - Or: `choco install git` (if you have Chocolatey)

2. **GitHub Account** - Free account
   - Sign up: https://github.com/signup

3. **GitHub Repository** - Create on GitHub
   - Go to: https://github.com/new
   - Name: `MMM-GoogleCalendar`
   - Make it Public
   - Don't initialize with README

---

## 🔐 GitHub Authentication

Pick ONE method:

### Method 1: GitHub CLI (Easiest)
```powershell
# Install
choco install gh

# Login
gh auth login

# Then all Git commands work automatically
```

### Method 2: Personal Access Token
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token"
3. Select "repo" permission
4. Copy the token
5. When Git asks for password, paste the token

### Method 3: SSH Keys
```powershell
# Generate key
ssh-keygen -t ed25519 -C "your-email@gmail.com"

# Add to GitHub: https://github.com/settings/keys
```

---

## 📂 What Gets Uploaded

**All 30 files** from `C:\MMM-GoogleCalendar-Enhanced\`:

```
✅ Core module files (5)
✅ Configuration files (6)
✅ Documentation files (14)
✅ Translation files (3)
✅ Test files (1)
✅ GitHub sync files (2) ← NEW
---
Total: 30 files (~95 KB)
```

**NOT uploaded** (blocked by .gitignore):
- ❌ `credentials.json` (your Google credentials - PRIVATE)
- ❌ `token.json` (your auth token - PRIVATE)
- ❌ `node_modules/` (will be reinstalled via npm)

---

## 🔗 Your GitHub URL

After syncing, your repository will be at:
```
https://github.com/YOUR_USERNAME/MMM-GoogleCalendar
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## ✅ Verify It Worked

1. Go to: `https://github.com/YOUR_USERNAME/MMM-GoogleCalendar`
2. You should see:
   - All your files listed
   - README.md displayed nicely
   - File count: ~30 files
   - No `credentials.json` or `token.json` (good!)

---

## 📚 Detailed Guide

For more details, see:
- **GITHUB_SYNC_GUIDE.md** - Complete step-by-step guide
- **GITHUB_SYNC_QUICK.md** - Quick checklist

---

## 🆘 Troubleshooting

### "Git not recognized"
- Install from: https://git-scm.com/download/win

### "Authentication failed"
- Use Personal Access Token instead of password
- Get token: https://github.com/settings/tokens

### "Repository already exists"
- Delete `.git` folder and try again
- Or use: `git remote set-url origin https://...`

### "Files not showing on GitHub"
- Wait 10-30 seconds for refresh
- Or refresh your browser

---

## 🎉 After Upload

Your repository is live! You can now:

✅ **Share** - Give link to others
✅ **Update** - Make changes and push again
✅ **Release** - Create version releases
✅ **Collaborate** - Accept pull requests
✅ **Document** - Add issues and wiki

---

## 📝 Future Updates

After the first sync, updating is easy:

```powershell
cd C:\MMM-GoogleCalendar-Enhanced
git add .
git commit -m "Your message describing changes"
git push
```

---

## 📖 Next Steps

1. **Install Git** (if not already installed)
2. **Create GitHub repository** (if you haven't)
3. **Run the sync commands** above
4. **Verify** files appear on GitHub
5. **Share** the GitHub link

---

## 🔗 Quick Links

| Resource | URL |
|----------|-----|
| Git Download | https://git-scm.com/download/win |
| GitHub Signup | https://github.com/signup |
| Create Repository | https://github.com/new |
| Personal Access Token | https://github.com/settings/tokens |
| SSH Keys | https://github.com/settings/keys |

---

## ✨ Ready?

All your files are in: `C:\MMM-GoogleCalendar-Enhanced\`

Follow the **Quick Start** section above to sync to GitHub!

---

**Questions?** See GITHUB_SYNC_GUIDE.md for detailed instructions.

**Ready to sync?** Start with: `git --version`
