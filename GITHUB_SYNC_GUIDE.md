# 📤 How to Sync to GitHub - Complete Guide

Since Git needs to be installed first, here's a complete step-by-step guide to get your MMM-GoogleCalendar-Enhanced folder on GitHub.

---

## 📋 Prerequisites

You need:
1. GitHub account (https://github.com)
2. Git installed on your computer
3. Your repository files (already ready in `C:\MMM-GoogleCalendar-Enhanced\`)

---

## 🔧 Step 1: Install Git (If Not Already Installed)

### Option A: Using Chocolatey (If you have it)
```powershell
choco install git
```

### Option B: Download Installer
1. Go to: https://git-scm.com/download/win
2. Download the latest version for Windows
3. Run the installer
4. Accept default settings
5. Complete installation
6. Restart terminal/PowerShell

### Verify Installation
```powershell
git --version
```

Should show something like: `git version 2.42.0.windows.1`

---

## 🍴 Step 2: Fork the Original Repository (Optional but Recommended)

This creates a copy of the original in your GitHub account.

1. Go to: https://github.com/randomBrainstormer/MMM-GoogleCalendar
2. Click "Fork" button (top right)
3. This creates: `https://github.com/YOUR_USERNAME/MMM-GoogleCalendar`

---

## 🆕 Step 3: Create a New Repository on GitHub

**Option A: If you forked above, skip this step**

**Option B: If creating new repository:**

1. Go to: https://github.com/new
2. Fill in:
   - Repository name: `MMM-GoogleCalendar` (or `MMM-GoogleCalendar-Enhanced`)
   - Description: "Google Calendar for MagicMirror² with full write access"
   - Public (so others can use it)
3. Do NOT initialize with README, .gitignore, or license (we have these)
4. Click "Create repository"

---

## ⚙️ Step 4: Configure Git Locally

### Set Your Git Identity
```powershell
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Replace with your actual name and GitHub email.

### Verify Configuration
```powershell
git config --global user.name
git config --global user.email
```

---

## 📁 Step 5: Initialize and Commit Files

### Navigate to Your Folder
```powershell
cd C:\MMM-GoogleCalendar-Enhanced
```

### Initialize Git Repository
```powershell
git init
```

### Add All Files
```powershell
git add .
```

### Create Initial Commit
```powershell
git commit -m "Initial commit: MMM-GoogleCalendar Enhanced with full write access

- Full OAuth scope (calendar read-write)
- Event creation, modification, deletion
- Enhanced UI with action buttons
- Comprehensive documentation
- Multi-language support
- Unit tests included
- Backward compatible"
```

---

## 🔗 Step 6: Connect to GitHub Repository

### Set Remote Origin
Replace `YOUR_USERNAME` with your GitHub username:

**If you forked the original:**
```powershell
git remote add origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
```

**If you created a new repository:**
```powershell
git remote add origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
```

### Verify Remote
```powershell
git remote -v
```

Should show:
```
origin  https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git (fetch)
origin  https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git (push)
```

---

## 📤 Step 7: Push to GitHub

### Set Branch to Main
```powershell
git branch -M main
```

### Push Your Code
```powershell
git push -u origin main
```

**First time only:** This will prompt for GitHub authentication.

If prompted, you can:
- Use GitHub CLI (easier)
- Use Personal Access Token
- Use SSH key

---

## 🔑 Step 8: GitHub Authentication

### Option A: GitHub CLI (Easiest)
```powershell
# Install GitHub CLI
choco install gh

# Authenticate
gh auth login

# Follow the prompts
```

### Option B: Personal Access Token
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token"
3. Give it repo permissions
4. Copy the token
5. When Git asks for password, paste the token

### Option C: SSH Key
```powershell
# Generate SSH key
ssh-keygen -t ed25519 -C "your-email@example.com"

# Add to GitHub: https://github.com/settings/keys
```

---

## ✅ Step 9: Verify Upload

1. Go to: `https://github.com/YOUR_USERNAME/MMM-GoogleCalendar`
2. You should see all your files
3. Check that `.gitignore` is working (no `credentials.json` or `token.json`)
4. Verify README.md displays properly

---

## 📝 Complete Command Summary

```powershell
# 1. Install Git (if needed)
# Download from https://git-scm.com/download/win

# 2. Configure Git
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"

# 3. Navigate to folder
cd C:\MMM-GoogleCalendar-Enhanced

# 4. Initialize and commit
git init
git add .
git commit -m "Initial commit: MMM-GoogleCalendar Enhanced"

# 5. Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
git branch -M main

# 6. Push to GitHub
git push -u origin main
```

---

## 🆘 Troubleshooting

### Error: "Git not recognized"
- Git not installed
- Solution: Install Git from https://git-scm.com/download/win

### Error: "fatal: not a git repository"
- Not in the right directory
- Solution: `cd C:\MMM-GoogleCalendar-Enhanced` first

### Error: "remote origin already exists"
- Origin was already set
- Solution: `git remote set-url origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git`

### Error: "Permission denied (publickey)"
- SSH authentication issue
- Solution: Use HTTPS instead of SSH, or set up SSH keys

### Error: "Authentication failed"
- Wrong password or token
- Solution: Check your GitHub credentials

### Files not appearing on GitHub
- Might take 10-30 seconds to refresh
- Check: https://github.com/YOUR_USERNAME/MMM-GoogleCalendar/tree/main

---

## 📋 Quick Checklist

- [ ] Git installed (`git --version` works)
- [ ] GitHub account created
- [ ] Repository created or forked
- [ ] Git configured with your name/email
- [ ] In correct directory: `C:\MMM-GoogleCalendar-Enhanced`
- [ ] Files added: `git add .`
- [ ] Committed: `git commit -m "..."`
- [ ] Remote added: `git remote add origin ...`
- [ ] Pushed: `git push -u origin main`
- [ ] Files appear on GitHub

---

## 🎉 After Upload

Your repository is now on GitHub! You can:

✅ Share the link: `https://github.com/YOUR_USERNAME/MMM-GoogleCalendar`
✅ Add more features
✅ Accept pull requests
✅ Collaborate with others
✅ Track changes with Git
✅ Create releases
✅ Document in README

---

## 📚 Next Steps

1. **Add SSH Key** (optional but recommended)
   - Makes future pushes easier
   - No password required

2. **Create Releases**
   - Go to "Releases" on GitHub
   - Create version tags
   - Describe changes

3. **Promote Your Project**
   - Share on MagicMirror forums
   - Add to awesome lists
   - Get community feedback

---

## 🔗 Useful Links

| Resource | URL |
|----------|-----|
| Git Installation | https://git-scm.com/download/win |
| GitHub Account | https://github.com/signup |
| GitHub Docs | https://docs.github.com |
| Git Cheatsheet | https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf |
| Personal Access Token | https://github.com/settings/tokens |
| SSH Keys | https://github.com/settings/keys |

---

## ✨ You're Ready!

Follow these steps and your MMM-GoogleCalendar-Enhanced will be on GitHub! 🚀

**Questions?** GitHub has great documentation at https://docs.github.com

---

**Need help with a specific step?** Let me know which step you're on!
