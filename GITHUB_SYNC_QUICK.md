# 🚀 GitHub Sync Quick Checklist

Fast 5-step checklist to get your files on GitHub.

---

## ✅ Pre-Sync Checklist

- [ ] Git installed on your computer
  ```powershell
  git --version
  ```
  If not: Download from https://git-scm.com/download/win

- [ ] GitHub account created
  Go to: https://github.com

- [ ] (Optional) Forked the original repository
  https://github.com/randomBrainstormer/MMM-GoogleCalendar → Fork

---

## 🔧 Sync Steps (Copy & Paste)

### Step 1: Configure Git (One-Time)
```powershell
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

### Step 2: Navigate to Folder
```powershell
cd C:\MMM-GoogleCalendar-Enhanced
```

### Step 3: Initialize and Commit
```powershell
git init
git add .
git commit -m "Initial commit: MMM-GoogleCalendar Enhanced with full write access"
```

### Step 4: Connect to GitHub
Replace `YOUR_USERNAME` with your GitHub username:
```powershell
git remote add origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
git branch -M main
```

### Step 5: Push to GitHub
```powershell
git push -u origin main
```

When prompted, enter your GitHub password or personal access token.

---

## ✅ Verify Upload

1. Go to: `https://github.com/YOUR_USERNAME/MMM-GoogleCalendar`
2. Verify all files appear
3. Check README.md displays

---

## 📋 First-Time GitHub Setup

If you don't have a GitHub repository yet:

1. Go to: https://github.com/new
2. Repository name: `MMM-GoogleCalendar`
3. Description: `Google Calendar for MagicMirror² with full write access`
4. Public (check this)
5. Do NOT check "Initialize with README"
6. Click "Create repository"
7. Then follow Sync Steps above

---

## 🔑 GitHub Authentication Options

### Option A: GitHub CLI (Recommended)
```powershell
# Install
choco install gh

# Login
gh auth login

# Then git push will work automatically
```

### Option B: Personal Access Token
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token"
3. Select: repo (full control)
4. Copy the token
5. When Git asks for password, paste token

### Option C: SSH (Advanced)
```powershell
ssh-keygen -t ed25519 -C "your@email.com"
# Add key to: https://github.com/settings/keys
```

---

## 🆘 If Something Goes Wrong

| Problem | Fix |
|---------|-----|
| "Git not recognized" | Install Git from https://git-scm.com |
| "Repository already exists" | Already initialized - delete `.git` folder and start over |
| "Authentication failed" | Check GitHub password/token |
| "Remote already exists" | `git remote set-url origin https://...` |
| "Permission denied" | Check SSH keys or use HTTPS instead |

---

## 📝 Common Commands After Upload

```powershell
# See status
git status

# Make changes, then add
git add .
git commit -m "Your message"
git push

# Create a release
git tag -a v1.0.0 -m "Version 1.0.0"
git push origin v1.0.0
```

---

## ✨ That's It!

Once pushed, you can:
- Share the GitHub link
- Accept contributions
- Track changes
- Create releases
- Collaborate

---

**GitHub Sync Guide:** See GITHUB_SYNC_GUIDE.md for detailed instructions

**Need more help?** Let me know!
