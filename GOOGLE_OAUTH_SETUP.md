# Google OAuth Setup Guide - MMM-GoogleCalendar Enhanced

Complete step-by-step instructions for obtaining Google Calendar API credentials with full read-write access.

---

## 📋 Overview

To use MMM-GoogleCalendar Enhanced, you need:
1. **Google Cloud Project** - Container for your API credentials
2. **Google Calendar API** - Enabled in your project
3. **OAuth 2.0 Credentials** - For authentication
4. **credentials.json** - Downloaded credentials file

---

## 🚀 Step-by-Step Setup

### Step 1: Create Google Cloud Project

**URL:** https://console.cloud.google.com/

1. Go to Google Cloud Console
2. Click the project dropdown (top left)
3. Click "NEW PROJECT"
4. Enter project name: `MMM-GoogleCalendar` (or your choice)
5. Click "CREATE"
6. Wait for project creation (takes 1-2 minutes)

---

### Step 2: Enable Google Calendar API

1. In Google Cloud Console, go to "APIs & Services"
2. Click "Library" in the left sidebar
3. Search for: `Google Calendar API`
4. Click on "Google Calendar API"
5. Click the blue "ENABLE" button
6. Wait for it to enable (takes a few seconds)

**Expected result:** You'll see "Google Calendar API - ENABLED" message

---

### Step 3: Configure OAuth Consent Screen

This screen asks users for permission to access their calendar.

1. Go to "APIs & Services" → "OAuth consent screen"
2. Under "User Type", select **"External"**
3. Click "CREATE"

#### Fill in the form:

**App Information**
- App name: `MMM-GoogleCalendar`
- User support email: `your-email@gmail.com`
- Developer contact: `your-email@gmail.com`

**Scopes**
1. Click "ADD OR REMOVE SCOPES"
2. In the search box, type: `https://www.googleapis.com/auth/calendar`
3. Check the checkbox for **"calendar"** (full read-write access)
4. Click "UPDATE"
5. Continue to next step

**Test Users**
1. Scroll down to "Test users"
2. Click "ADD USERS"
3. Enter your Google account email (the one with the calendar you want to manage)
4. Click "ADD"

**Important:** Your account email MUST be added as a test user, or you'll get an authorization error.

5. Click "SAVE AND CONTINUE"
6. Review the summary
7. Click "BACK TO DASHBOARD" (optional - keep app in Testing mode for now)

---

### Step 4: Create OAuth 2.0 Desktop Credentials

1. Go to "APIs & Services" → "Credentials"
2. Click "CREATE CREDENTIALS" (top left)
3. Select **"OAuth client ID"**

#### Configure Application Type

- Choose **"Desktop application"** from the dropdown
  - ⚠️ **Important:** Do NOT choose "Web application" or other types
  - Only Desktop application is supported

- Give it a name: `MMM-GoogleCalendar Client` (or your choice)
- Click "CREATE"

#### Download Credentials

A dialog will appear showing:
- Client ID
- Client Secret

**Click "DOWNLOAD JSON"** - this downloads your credentials

You'll get a file like: `client_secret_[long-string].json`

---

### Step 5: Place credentials.json in Module

1. Rename the downloaded file to: `credentials.json`
   - From: `client_secret_xxxxxxxxx.json`
   - To: `credentials.json`

2. Place it in your MMM-GoogleCalendar directory:
   ```
   ~/MagicMirror/modules/MMM-GoogleCalendar/credentials.json
   ```

**Important:** This file contains secrets - never commit it to GitHub!

---

### Step 6: Authorize the Module

Now authorize the module to access your calendar:

```bash
cd ~/MagicMirror/modules/MMM-GoogleCalendar
node authorize.js
```

**What happens:**
1. Terminal shows an authorization URL
2. A browser window opens automatically (or use the URL manually)
3. Sign in with your Google account
4. Grant calendar access permissions
5. Browser redirects (might show error page - this is normal)
6. Terminal shows success message
7. File `token.json` is created

**Result:** `token.json` file created in module directory

---

## ✅ Verification Checklist

After completing setup, verify:

- [ ] Google Cloud Console project created
- [ ] Google Calendar API enabled
- [ ] OAuth consent screen configured
- [ ] Test user added (your email)
- [ ] Desktop OAuth credentials created
- [ ] `credentials.json` downloaded and placed in module
- [ ] `node authorize.js` completed successfully
- [ ] `token.json` file created

---

## 🔍 Finding Your Calendar ID

After authorization, find your calendar ID:

1. Go to https://calendar.google.com
2. Click settings icon (⚙️) → "Settings"
3. In left sidebar: "Settings for my calendars"
4. Click on your calendar
5. Scroll to "Integrate calendar" section
6. Copy your **Calendar ID** (looks like: `your-email@gmail.com` or with `@group.calendar.google.com`)

Add to `~/MagicMirror/config/config.js`:

```javascript
{
  module: 'MMM-GoogleCalendar',
  config: {
    calendars: [
      {
        calendarID: 'your-calendar-id-here'
      }
    ]
  }
}
```

---

## ⚠️ Common Issues & Solutions

### Issue: "Google hasn't verified this app"

**This is NORMAL** when your app is in Testing mode.

**Solution:**
1. Click "Advanced"
2. Click "Go to MMM-GoogleCalendar (unsafe)"
3. Grant permissions

You'll only see this during testing. Once published, it won't appear.

### Issue: "Authorization failed: access_denied"

**Cause:** Your email is not added as a test user

**Solution:**
1. Go to Google Cloud Console
2. "APIs & Services" → "OAuth consent screen"
3. Scroll to "Test users"
4. Click "ADD USERS"
5. Add your Google account email
6. Save
7. Delete `token.json` in module directory
8. Run `node authorize.js` again

### Issue: "Browser didn't open automatically"

**Solution:**
1. The terminal will show a URL
2. Copy the entire URL
3. Paste into your browser manually
4. Complete authorization
5. Browser redirects to localhost
6. Copy the new URL from address bar
7. Paste into terminal when prompted

### Issue: "credentials.json not found"

**Cause:** File not in correct location

**Solution:**
```bash
# Correct location:
~/MagicMirror/modules/MMM-GoogleCalendar/credentials.json

# Verify:
cd ~/MagicMirror/modules/MMM-GoogleCalendar
ls -la credentials.json

# If not there, download from Google Cloud Console again
```

### Issue: "token.json not found" after restarting

**Cause:** Authorization incomplete or file deleted

**Solution:**
```bash
cd ~/MagicMirror/modules/MMM-GoogleCalendar
rm token.json  # Delete if exists
node authorize.js  # Re-authorize
```

---

## 🔐 Publishing Your App (Optional)

Once you're happy with the setup, publish your app to avoid token expiration:

1. Go to "APIs & Services" → "OAuth consent screen"
2. Click "PUBLISH APP"
3. Confirm by clicking "Publish"
4. Delete `token.json`
5. Run `node authorize.js` again

**Benefits:**
- Tokens last 6 months instead of 7 days
- No more frequent re-authorizations
- Users see "Verified by Google" badge

---

## 📋 OAuth Scope Details

This module uses: `https://www.googleapis.com/auth/calendar`

This scope provides:
- ✅ Read calendar events
- ✅ Create new events
- ✅ Update existing events
- ✅ Delete events
- ✅ Access event details (location, attendees, etc.)

**Previous versions used:** `calendar.readonly` (read-only)

---

## 🔒 Security Best Practices

1. **Never commit credentials.json to GitHub**
   - Add to `.gitignore` (already done)
   - Check that it's not in your repository

2. **Never commit token.json to GitHub**
   - Also in `.gitignore`
   - Contains your refresh token

3. **Keep credentials private**
   - Don't share `credentials.json` with others
   - Only share calendar IDs (which are semi-public anyway)

4. **Revoke access if needed**
   - Go to https://myaccount.google.com/permissions
   - Find "MMM-GoogleCalendar"
   - Click "Remove access"

---

## 📱 Multi-Calendar Setup

If you want to display multiple calendars:

1. Repeat the authorization for each calendar
2. Add each calendar ID to your config:

```javascript
{
  module: 'MMM-GoogleCalendar',
  config: {
    calendars: [
      {
        symbol: 'briefcase',
        calendarID: 'work-calendar@group.calendar.google.com'
      },
      {
        symbol: 'home',
        calendarID: 'home-calendar@group.calendar.google.com'
      }
    ]
  }
}
```

---

## ✨ Testing Authorization

After setup, test it works:

```bash
cd ~/MagicMirror/modules/MMM-GoogleCalendar

# Test 1: Check credentials.json exists
ls -la credentials.json

# Test 2: Check token.json exists
ls -la token.json

# Test 3: Check Node.js can read it
node -e "console.log(require('./token.json'))"

# Test 4: Start MagicMirror and check logs
pm2 logs mm
```

Look for:
- ✅ "MMM-GoogleCalendar helper started..."
- ✅ Events displayed on mirror
- ❌ No authorization errors

---

## 📞 Troubleshooting Resources

1. **Google OAuth Docs:** https://developers.google.com/identity/protocols/oauth2
2. **Calendar API Docs:** https://developers.google.com/calendar/api
3. **Common Issues:** See "Common Issues & Solutions" above
4. **MagicMirror Logs:** `pm2 logs mm`

---

## ✅ After Setup

Once authorized, the module will:
1. Read your calendar events automatically
2. Display them on your MagicMirror
3. Refresh every 5 minutes (configurable)
4. Allow creating/editing/deleting events (if enabled)

**No further setup needed!** The token will refresh automatically.

---

## 🎯 Summary Checklist

- [ ] Created Google Cloud Project
- [ ] Enabled Google Calendar API
- [ ] Configured OAuth consent screen
- [ ] Added test user (your email)
- [ ] Created Desktop OAuth credentials
- [ ] Downloaded `credentials.json`
- [ ] Placed in module directory
- [ ] Ran `node authorize.js`
- [ ] Got `token.json` created
- [ ] Found calendar ID
- [ ] Added to MagicMirror config
- [ ] Restarted MagicMirror
- [ ] Verified calendar displays
- [ ] (Optional) Published app for production

---

**You're ready to use MMM-GoogleCalendar Enhanced!** 🎉

For more help, see:
- **README.md** - Full documentation
- **QUICKSTART.md** - 5-minute setup
- **API.md** - API reference
