# 🔐 Google OAuth - Complete Setup Overview

One-page summary of everything you need to set up Google OAuth for MMM-GoogleCalendar Enhanced.

---

## ⏱️ Time Required

- **Total Setup Time:** 15-20 minutes
- **Google Cloud Setup:** 5-10 minutes
- **Module Authorization:** 5-10 minutes

---

## 🎯 What You'll Get

After setup:
- ✅ Full read-write access to Google Calendar
- ✅ Can create, edit, and delete events
- ✅ Module automatically refreshes tokens
- ✅ No further action needed (tokens refresh automatically)

---

## 🚀 The 6 Steps (Quick Version)

### 1️⃣ Create Project
- Go to: https://console.cloud.google.com/projectcreate
- Click "Create"
- Enter project name: `MMM-GoogleCalendar`

### 2️⃣ Enable API
- Go to: https://console.cloud.google.com/apis/library/calendar-json.googleapis.com
- Click "Enable"

### 3️⃣ Setup Consent Screen
- Go to: https://console.cloud.google.com/apis/consent
- Choose "External"
- Fill form:
  - App name: `MMM-GoogleCalendar`
  - Email: Your email
- Add scopes: Search `calendar` → Select it
- Add test users: Your Google account email

### 4️⃣ Create Credentials
- Go to: https://console.cloud.google.com/apis/credentials
- Click "Create Credentials" → "OAuth client ID"
- Choose: **"Desktop application"**
- Click "Download JSON"

### 5️⃣ Place File
- Rename downloaded file to: `credentials.json`
- Move to: `~/MagicMirror/modules/MMM-GoogleCalendar/credentials.json`

### 6️⃣ Authorize
```bash
cd ~/MagicMirror/modules/MMM-GoogleCalendar
node authorize.js
# Follow browser prompts
```

**Done!** ✅

---

## 📋 What Gets Created

```
After Setup:
├── credentials.json    ← Downloaded from Google (your credentials)
└── token.json          ← Created by authorize.js (your tokens)

Both files stay in module directory
Both are ignored by Git (.gitignore)
```

---

## 🔑 Key Points

| Point | Details |
|-------|---------|
| **Scope** | `calendar` (full read-write access) |
| **Credential Type** | Desktop application (NOT web app) |
| **Files Needed** | credentials.json (downloaded) |
| **Token Created** | token.json (auto-generated) |
| **Authorization** | 1x setup with browser |
| **Tokens** | Auto-refresh (no maintenance) |
| **URL** | localhost:3000 (local only) |

---

## ⚠️ Important Notes

### Must Do
✅ Add your email as test user in OAuth Consent Screen
✅ Download credentials for "Desktop application" type
✅ Name file `credentials.json` exactly
✅ Place in module directory

### Never Do
❌ Commit credentials.json to GitHub
❌ Share credentials.json with others
❌ Use "Web application" credential type
❌ Skip the test user setup

---

## 🆘 If Something Goes Wrong

| Problem | Fix |
|---------|-----|
| "access_denied" | Add your email as test user, re-run authorize.js |
| "Browser didn't open" | Copy URL from terminal, paste in browser manually |
| "credentials.json not found" | Check file is in correct directory and spelled right |
| "token.json not found" | Run `node authorize.js` again |

**See:** GOOGLE_OAUTH_SETUP.md for detailed troubleshooting

---

## 🔄 OAuth Scope Explained

This module uses: `https://www.googleapis.com/auth/calendar`

Permissions you grant:
- ✅ View calendar events
- ✅ Create new events
- ✅ Edit events
- ✅ Delete events
- ✅ Manage event details

---

## 📊 Setup Checklist

- [ ] Created Google Cloud Project
- [ ] Enabled Google Calendar API
- [ ] Configured OAuth Consent Screen
- [ ] Added your email as test user
- [ ] Created Desktop OAuth credentials
- [ ] Downloaded credentials.json
- [ ] Placed in module directory
- [ ] Ran `node authorize.js`
- [ ] Browser opened and authorized
- [ ] `token.json` file created
- [ ] Verified calendar displays

---

## 🎉 After Setup Works

Your module will:
1. Start automatically with MagicMirror
2. Load credentials from `token.json`
3. Fetch your calendar events
4. Display on your mirror
5. Refresh tokens automatically
6. No manual maintenance needed

**Set it and forget it!** 🚀

---

## 📚 Full Guides

For more details, see:
- **GOOGLE_OAUTH_SETUP.md** - Step-by-step with screenshots
- **OAUTH_FLOW.md** - How OAuth works (with diagrams)
- **OAUTH_REFERENCE.md** - Quick reference and commands
- **README.md** - Complete documentation

---

## 🔗 Direct Links

| Resource | Link |
|----------|------|
| Create Project | https://console.cloud.google.com/projectcreate |
| Enable Calendar API | https://console.cloud.google.com/apis/library/calendar-json.googleapis.com |
| OAuth Consent Screen | https://console.cloud.google.com/apis/consent |
| Create Credentials | https://console.cloud.google.com/apis/credentials |
| Manage Permissions | https://myaccount.google.com/permissions |
| Google Calendar | https://calendar.google.com |
| Calendar Settings | https://calendar.google.com/calendar/u/0/r/settings |

---

## ✨ That's It!

6 simple steps, 15-20 minutes, and you're ready to go! 🎊

**Questions?** See GOOGLE_OAUTH_SETUP.md

**Ready?** Start with Step 1! 👉

---

**OAuth Setup Complete Guide:** GOOGLE_OAUTH_SETUP.md
**OAuth Flow Diagrams:** OAUTH_FLOW.md
**OAuth Quick Reference:** OAUTH_REFERENCE.md
