# 📋 Copy-Paste GitHub Sync Commands

All commands you need to sync to GitHub - ready to copy and paste.

---

## ⚡ FASTEST WAY (4 Commands)

Run these in PowerShell in order:

### Command 1: Navigate to Folder
```powershell
cd C:\MMM-GoogleCalendar-Enhanced
```

### Command 2: Initialize Git
```powershell
git init; git add .; git commit -m "Initial commit: MMM-GoogleCalendar Enhanced with full write access"
```

### Command 3: Connect to GitHub
```powershell
git remote add origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git; git branch -M main
```

⚠️ **REPLACE:** `YOUR_USERNAME` with your GitHub username

### Command 4: Push to GitHub
```powershell
git push -u origin main
```

**Done!** ✅

---

## 📋 Detailed Steps (Copy One by One)

### Pre-Check
Check Git is installed:
```powershell
git --version
```

If error, install from: https://git-scm.com/download/win

### Step 1: Configure Git (First Time Only)
```powershell
git config --global user.name "Your Name"
```

```powershell
git config --global user.email "your-email@gmail.com"
```

### Step 2: Go to Folder
```powershell
cd C:\MMM-GoogleCalendar-Enhanced
```

### Step 3: Initialize Repository
```powershell
git init
```

### Step 4: Add All Files
```powershell
git add .
```

### Step 5: Create Commit
```powershell
git commit -m "Initial commit: MMM-GoogleCalendar Enhanced

- Full OAuth scope (calendar read-write)
- Event creation, modification, deletion
- Enhanced UI with action buttons
- Comprehensive documentation
- Multi-language support
- Unit tests included
- Backward compatible"
```

### Step 6: Add GitHub Remote
Replace `YOUR_USERNAME`:
```powershell
git remote add origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
```

### Step 7: Set Main Branch
```powershell
git branch -M main
```

### Step 8: Push to GitHub
```powershell
git push -u origin main
```

---

## 🔧 If You Get Errors

### Error: "Git not found"
**Fix:** Install Git
```powershell
# Option 1: Using Chocolatey (if installed)
choco install git

# Option 2: Download installer
# https://git-scm.com/download/win
```

### Error: "Repository already exists"
**Fix:** Delete .git folder first
```powershell
Remove-Item -Path .git -Recurse -Force
git init
# Then continue with steps above
```

### Error: "Authentication failed"
**Fix:** Use GitHub CLI or Personal Access Token
```powershell
# Install GitHub CLI
choco install gh

# Login
gh auth login
```

### Error: "Remote origin already exists"
**Fix:** Remove and re-add remote
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
```

---

## 🔄 Future Sync (After Initial Upload)

To push updates later:

```powershell
cd C:\MMM-GoogleCalendar-Enhanced
git add .
git commit -m "Your message here"
git push
```

---

## 📝 Useful Additional Commands

### Check Status
```powershell
git status
```

### See Commit History
```powershell
git log --oneline
```

### Create a Release Tag
```powershell
git tag -a v1.0.0 -m "Version 1.0.0"
git push origin v1.0.0
```

### View Remote URL
```powershell
git remote -v
```

### Change Remote URL
```powershell
git remote set-url origin https://github.com/YOUR_USERNAME/NEW_REPO.git
```

---

## 🎯 Complete Command List

### Everything in One Block (For Reference)

```powershell
# Configuration (one-time)
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Navigate to folder
cd C:\MMM-GoogleCalendar-Enhanced

# Initialize and commit
git init
git add .
git commit -m "Initial commit: MMM-GoogleCalendar Enhanced"

# Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## ✅ Checklist

- [ ] Git installed (`git --version` works)
- [ ] GitHub account created
- [ ] GitHub repository created (or fork prepared)
- [ ] In correct folder: `C:\MMM-GoogleCalendar-Enhanced`
- [ ] Commands executed successfully
- [ ] Files visible on GitHub

---

## 📊 Step-by-Step Visual

```
Start
  ↓
Install Git (if needed)
  ↓
cd C:\MMM-GoogleCalendar-Enhanced
  ↓
git init
  ↓
git add .
  ↓
git commit -m "..."
  ↓
git remote add origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
  ↓
git branch -M main
  ↓
git push -u origin main
  ↓
Enter GitHub credentials
  ↓
✅ Done!
```

---

## 🔗 Important Variables

Replace these in commands:

| Variable | Example | Where |
|----------|---------|-------|
| `YOUR_USERNAME` | `john-doe` | GitHub username |
| `YOUR_EMAIL` | `john@example.com` | Your email |
| `YOUR_NAME` | `John Doe` | Your name |

---

## 📱 On Mobile?

Can't type long URLs? Here's the short form:

```powershell
# Go to folder
cd C:\MMM-GoogleCalendar-Enhanced

# Setup
git init
git add .
git commit -m "Add MMM-GoogleCalendar Enhanced"

# To GitHub
git remote add origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
git branch -M main
git push -u origin main
```

---

## 🎯 Quick Reference

**First time?**
→ Copy "Complete Command List" above

**Have Git already?**
→ Start from "Navigate to folder"

**Just updating?**
→ Use "Future Sync" section

---

## ✨ That's It!

Copy and paste the commands above to sync your repository to GitHub!

**Questions?** See README_GITHUB_SYNC.md or GITHUB_SYNC_GUIDE.md

**Ready?** Start copying! 🚀
