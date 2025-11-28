# 📋 Google OAuth Quick Reference

Fast lookup for OAuth setup, scopes, and troubleshooting.

---

## 🔗 Quick Links

| Resource | URL |
|----------|-----|
| Google Cloud Console | https://console.cloud.google.com |
| Create Project | https://console.cloud.google.com/projectcreate |
| Enable Calendar API | https://console.cloud.google.com/apis/library/calendar-json.googleapis.com |
| OAuth Consent Screen | https://console.cloud.google.com/apis/consent |
| Create Credentials | https://console.cloud.google.com/apis/credentials |
| Manage Permissions | https://myaccount.google.com/permissions |
| Google Calendar | https://calendar.google.com |
| Google Calendar Settings | https://calendar.google.com/calendar/u/0/r/settings |

---

## ⚙️ OAuth Scope Reference

### Scope: `https://www.googleapis.com/auth/calendar`

**Full Read-Write Access**

Permissions:
- ✅ Read calendar events
- ✅ Create events
- ✅ Update events
- ✅ Delete events
- ✅ Manage attendees
- ✅ Set event properties

Used by: MMM-GoogleCalendar Enhanced

---

## 🔐 Credentials File Structure

### credentials.json (Downloaded from Google)

```json
{
  "installed": {
    "client_id": "xxxxx-yyyyy.apps.googleusercontent.com",
    "project_id": "my-project-id",
    "auth_uri": "https://accounts.google.com/o/oauth2/auth",
    "token_uri": "https://oauth2.googleapis.com/token",
    "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
    "client_secret": "XXXXXXXXXXXXXX",
    "redirect_uris": ["http://localhost:3000"]
  }
}
```

**Key Fields:**
- `client_id` - Your app identifier
- `client_secret` - Your secret (KEEP PRIVATE!)
- `redirect_uris` - Where OAuth redirects (localhost:3000)

---

## 🔑 Token File Structure

### token.json (Created by authorize.js)

```json
{
  "type": "authorized_user",
  "client_id": "xxxxx-yyyyy.apps.googleusercontent.com",
  "client_secret": "XXXXXXXXXXXXXX",
  "refresh_token": "1//xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "access_token": "ya29.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "scope": "https://www.googleapis.com/auth/calendar",
  "expiry_date": 1234567890
}
```

**Key Fields:**
- `access_token` - Used for API requests (expires in 1 hour)
- `refresh_token` - Used to get new access tokens (long-lived)
- `expiry_date` - When access_token expires

---

## 🚀 Setup Commands

```bash
# Navigate to module
cd ~/MagicMirror/modules/MMM-GoogleCalendar

# Authorize (first time)
node authorize.js

# Re-authorize (if needed)
rm token.json
node authorize.js

# Check credentials exist
ls -la credentials.json token.json

# View credentials (be careful!)
cat credentials.json

# View token (be careful!)
cat token.json
```

---

## ✅ Verification Checklist

```bash
# All files present?
ls -la credentials.json
ls -la token.json

# Can read JSON?
node -e "console.log(JSON.stringify(require('./credentials.json'), null, 2))"
node -e "console.log(JSON.stringify(require('./token.json'), null, 2))"

# Start module
cd ~/MagicMirror/modules/MMM-GoogleCalendar
npm install
node authorize.js  # If needed
cd ~/MagicMirror
npm start  # or pm2 restart mm
```

---

## 🔄 OAuth Request/Response Examples

### Authorization Code Request

```
GET https://accounts.google.com/o/oauth2/auth?
  client_id=xxxxx.apps.googleusercontent.com&
  redirect_uri=http://localhost:3000&
  response_type=code&
  scope=https://www.googleapis.com/auth/calendar&
  access_type=offline
```

**Response:** Redirect to `http://localhost:3000?code=AUTH_CODE`

### Token Exchange Request

```
POST https://oauth2.googleapis.com/token
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code&
code=AUTH_CODE&
client_id=xxxxx.apps.googleusercontent.com&
client_secret=XXXXXX&
redirect_uri=http://localhost:3000
```

**Response:**
```json
{
  "access_token": "ya29.XXXXXXX",
  "expires_in": 3600,
  "refresh_token": "1//XXXXXX",
  "scope": "https://www.googleapis.com/auth/calendar",
  "token_type": "Bearer"
}
```

### Refresh Token Request

```
POST https://oauth2.googleapis.com/token
Content-Type: application/x-www-form-urlencoded

grant_type=refresh_token&
client_id=xxxxx.apps.googleusercontent.com&
client_secret=XXXXXX&
refresh_token=1//XXXXXX
```

---

## 📊 Common Error Codes

| Error | Cause | Solution |
|-------|-------|----------|
| `access_denied` | User not in test users | Add email to test users in OAuth Consent Screen |
| `invalid_grant` | Code expired or already used | Run `node authorize.js` again |
| `invalid_client` | Bad credentials | Download fresh credentials.json |
| `unauthorized_client` | App not properly configured | Check OAuth Consent Screen settings |
| `redirect_mismatch` | Wrong redirect URI | Should be `http://localhost:3000` |
| `invalid_scope` | Scope not enabled | Enable Google Calendar API |

---

## 🛠️ Troubleshooting

### Symptom: "Authorization failed: credentials.json not found"

```bash
# Check file exists
ls -la ~/MagicMirror/modules/MMM-GoogleCalendar/credentials.json

# If missing:
# Download from Google Cloud Console
# Place in module directory
```

### Symptom: "Authorization failed: token.json not found"

```bash
cd ~/MagicMirror/modules/MMM-GoogleCalendar
node authorize.js
```

### Symptom: Browser shows "Error 403: access_denied"

1. Go to OAuth Consent Screen
2. Add your email as test user
3. Delete token.json
4. Run `node authorize.js` again

### Symptom: "Invalid OAuth scope"

1. Check `authorize.js` has correct scope:
   ```javascript
   "https://www.googleapis.com/auth/calendar"
   ```
2. Delete token.json
3. Run `node authorize.js` again

### Symptom: Authorization works, but no events show

```bash
# Check calendar ID in config
# Should look like: user@gmail.com or calendar@group.calendar.google.com

# Check MagicMirror logs
pm2 logs mm

# Verify API is enabled
# Go to Google Cloud Console → APIs & Services → Library
# Search for "Calendar" and verify it's ENABLED
```

---

## 🔒 Security Commands

### Revoke Access

```bash
# Remove module from Google Account
# Go to: https://myaccount.google.com/permissions

# Or delete token.json to force re-authorization
rm ~/MagicMirror/modules/MMM-GoogleCalendar/token.json
```

### Never Do This

```bash
# ❌ Don't commit credentials!
git add credentials.json  # NO!

# ❌ Don't commit token!
git add token.json  # NO!

# ✅ Check .gitignore instead
cat .gitignore
```

---

## 📱 API Endpoints Reference

### Calendar Events Endpoints

```
GET /calendars/{calendarId}/events
  → Get list of events

GET /calendars/{calendarId}/events/{eventId}
  → Get specific event

POST /calendars/{calendarId}/events
  → Create new event

PATCH /calendars/{calendarId}/events/{eventId}
  → Update event

DELETE /calendars/{calendarId}/events/{eventId}
  → Delete event
```

---

## 🎯 Setup Decision Tree

```
Start
  ├─ credentials.json exists?
  │  ├─ Yes → Go to "Check token.json"
  │  └─ No → Download from Google Cloud Console
  │
  ├─ Check token.json
  │  ├─ Yes → Skip to "Final Check"
  │  └─ No → Run node authorize.js
  │
  ├─ Final Check
  │  ├─ MagicMirror starts? → Success! ✓
  │  └─ Errors? → See troubleshooting
```

---

## 📋 Scope Comparison

| Scope | Read Events | Create | Update | Delete |
|-------|------------|--------|--------|--------|
| `calendar.readonly` | ✅ | ❌ | ❌ | ❌ |
| `calendar` | ✅ | ✅ | ✅ | ✅ |

MMM-GoogleCalendar Enhanced uses: **`calendar`** (full access)

---

## 🔄 Token Expiration

```
Access Token:
  ├─ Issued: Immediately
  ├─ Expires: 1 hour (3600 seconds)
  ├─ Auto-refreshed: Yes
  └─ User action: None needed

Refresh Token:
  ├─ Issued: Once at authorization
  ├─ Expires: 6 months (if unused for 6 months)
  ├─ Auto-used: Yes (to get new access tokens)
  └─ User action: Just re-authorize if expired

Test Mode Token:
  ├─ Access token: 1 hour
  ├─ Refresh token: 7 days
  └─ Action: Re-authorize every week (publish app to fix)

Production Mode Token:
  ├─ Access token: 1 hour
  ├─ Refresh token: 6 months
  └─ Action: Re-authorize every 6 months (or never)
```

---

## 💡 Pro Tips

1. **Publish your app** to avoid frequent re-authorizations
   ```
   Google Cloud Console → OAuth Consent Screen → Publish App
   ```

2. **Use specific calendar IDs** for better control
   ```
   Primary: user@gmail.com
   Shared: calendar@group.calendar.google.com
   ```

3. **Multiple calendars** use separate authorize.js for each
   ```
   One credentials.json works for all
   But each needs its own token.json
   ```

4. **Keep credentials.json backed up** (safely!)
   ```
   # Keep a copy in secure location
   # Not in Git, not on public internet
   ```

5. **Monitor API usage** to stay under quotas
   ```
   Google Cloud Console → APIs & Services → Library
   → Google Calendar API → Quotas
   ```

---

## 🆘 Emergency Commands

```bash
# Start fresh (complete reset)
cd ~/MagicMirror/modules/MMM-GoogleCalendar
rm token.json
node authorize.js

# Re-authenticate everything
rm token.json credentials.json
# Download new credentials.json from Google
node authorize.js

# Check if working
pm2 logs mm | grep -i "calendar\|error\|success"

# Restart MagicMirror
pm2 restart mm
```

---

**Quick setup:** 
1. Download `credentials.json` from Google Cloud Console
2. Place in `~/MagicMirror/modules/MMM-GoogleCalendar/`
3. Run `node authorize.js`
4. Done! ✅

---

See **GOOGLE_OAUTH_SETUP.md** for detailed instructions.
