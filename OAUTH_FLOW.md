# OAuth Flow Diagram & Process

## 🔄 Authorization Flow

```
┌─────────────────────────────────────────────────────────────┐
│  MMM-GoogleCalendar Authorization Process                   │
└─────────────────────────────────────────────────────────────┘

1. User Setup
   ├─ Create Google Cloud Project
   ├─ Enable Calendar API
   ├─ Configure OAuth Consent Screen
   └─ Create Desktop OAuth Credentials
        ↓
        Download credentials.json
        ↓
   
2. Module Setup
   ├─ Place credentials.json in module directory
   ├─ Run: node authorize.js
   │    │
   │    ├─ Reads credentials.json
   │    ├─ Generates authorization URL
   │    └─ Opens browser (or displays URL)
   │
   └─ Browser Authorization
        ├─ User signs in to Google
        ├─ User grants calendar permissions
        ├─ Google redirects with authorization code
        └─ Module exchanges code for tokens
               ↓
           Saves token.json
               ↓

3. Ongoing Use
   ├─ Module reads token.json
   ├─ Uses refresh token to get new access tokens
   ├─ Accesses Google Calendar API
   └─ Displays events on mirror

```

---

## 📊 Component Interaction

```
┌──────────────────┐
│  Google Account  │
│   (Calendar)     │
└────────┬─────────┘
         │
         │ OAuth 2.0
         │
         ▼
┌──────────────────────────────┐
│  Google OAuth Server         │
│  - Authenticates user        │
│  - Issues access tokens      │
│  - Issues refresh tokens     │
└────────┬─────────────────────┘
         │
         │ Tokens
         │
         ▼
┌──────────────────────────────┐
│  MagicMirror Module          │
│  - authorize.js              │
│  - node_helper.js            │
│  - Stores token.json         │
└────────┬─────────────────────┘
         │
         │ API Requests
         │
         ▼
┌──────────────────────────────┐
│  Google Calendar API         │
│  - GET events                │
│  - POST create event         │
│  - PATCH update event        │
│  - DELETE remove event       │
└──────────────────────────────┘

```

---

## 🔑 OAuth Scope Hierarchy

```
┌─ https://www.googleapis.com/auth/calendar
   │
   ├─ Read Permissions (calendar.readonly)
   │  ├─ List calendars
   │  ├─ Get events
   │  ├─ Read event details
   │  └─ Read attendees
   │
   └─ Write Permissions (NEW - calendar)
      ├─ Create events
      ├─ Update events
      ├─ Delete events
      ├─ Update attendees
      ├─ Change event status
      └─ Manage event properties
```

---

## 📁 File Organization

```
MagicMirror/
├── modules/
│   └── MMM-GoogleCalendar/
│       ├── credentials.json ⬅️ Downloaded from Google
│       ├── token.json       ⬅️ Created by authorize.js
│       ├── authorize.js     ⬅️ Reads credentials.json
│       ├── node_helper.js   ⬅️ Uses token.json
│       └── MMM-GoogleCalendar.js
│
└── config/
    └── config.js
        └── contains calendarID
```

---

## 🔐 Token Management

```
Initial Authorization
┌─ user runs: node authorize.js
├─ Browser opens
├─ User signs in
├─ User grants permissions
├─ Authorization code returned
├─ Module exchanges code for tokens
└─ Saves to token.json
   ├─ access_token (expires in 1 hour)
   ├─ refresh_token (long-lived)
   ├─ expires_in (3600 seconds)
   └─ token_type ("Bearer")

Ongoing Use
┌─ access_token expires
├─ Module checks token.json
├─ Uses refresh_token
├─ Gets new access_token from Google
├─ Updates token.json
└─ Continues using calendar
```

---

## 🛡️ Security Model

```
Local System (Private)
┌──────────────────────┐
│  credentials.json    │ ⬅️ Private! Never share
│  - client_id         │
│  - client_secret     │
│  - redirect_uris     │
└──────────────────────┘

Local System (Private)
┌──────────────────────┐
│  token.json          │ ⬅️ Private! Never commit to Git
│  - access_token      │
│  - refresh_token     │
│  - expires_in        │
└──────────────────────┘
         │
         │ (Secure HTTPS)
         │
         ▼
Google Servers
┌──────────────────────┐
│  OAuth Verification  │
│  - Validates tokens  │
│  - Returns data      │
│  - Issues new tokens │
└──────────────────────┘
```

---

## 🚀 Request/Response Flow

```
1. Initialize Authorization
   Client → Google: "I have credentials.json"
   Google → Client: "Here's an authorization URL"

2. User Authorization
   Client → Browser: "Open this URL"
   Browser → Google: "User wants to authorize"
   User → Google: "I approve!"
   Google → Browser: "Here's the code: XXXXX"

3. Token Exchange
   Client → Google: "Here's the code, here's my secret"
   Google → Client: "Here's your access_token and refresh_token"
   Client → Disk: "Save tokens to token.json"

4. API Requests
   Each Request:
   Client → Google API: "Here's my access_token"
   Google API → Client: "Here's your calendar data"
   
   If token expires:
   Client → Google: "Here's my refresh_token"
   Google → Client: "Here's your new access_token"
```

---

## 📋 OAuth Consent Screen Flow

```
User clicks authorize link
         ↓
┌──────────────────────────────┐
│  Google Sign-In              │
│  - Enter email               │
│  - Enter password            │
│  - (Optional 2FA)            │
└──────┬───────────────────────┘
       ↓
┌──────────────────────────────┐
│  OAuth Consent Screen        │
│  - App name                  │
│  - Requested scopes          │
│  - "By proceeding you allow" │
└──────┬───────────────────────┘
       ↓
    User clicks "Allow"
       ↓
┌──────────────────────────────┐
│  Redirect to localhost:3000  │
│  + authorization code        │
│  (May show error page OK)    │
└──────────────────────────────┘
```

---

## 🔄 Google Cloud Console Navigation

```
Google Cloud Console
│
├─ Home
│  └─ Select Project
│
├─ APIs & Services
│  │
│  ├─ Dashboard
│  │  └─ View all APIs
│  │
│  ├─ Library
│  │  └─ Search for "Google Calendar API"
│  │     └─ Enable it
│  │
│  ├─ OAuth consent screen
│  │  ├─ Choose "External"
│  │  ├─ Fill app info
│  │  ├─ Add scopes (calendar)
│  │  └─ Add test users (YOUR EMAIL)
│  │
│  └─ Credentials
│     ├─ Create OAuth 2.0 Client ID
│     ├─ Choose "Desktop application"
│     ├─ Download JSON
│     └─ Rename to credentials.json
│
└─ Permissions
   └─ Manage test users
```

---

## 📊 Token Lifecycle

```
Time →

Authorization
      ↓
   [token.json created]
      │
      │ access_token expires after 1 hour
      ↓
   [Check token expiry]
      │
      ├─ Still valid?
      │  └─ Use it
      │
      └─ Expired?
         └─ Use refresh_token
            ↓
            [Get new access_token]
            ↓
            [Update token.json]
            ↓
            [Continue using]

This repeats indefinitely until:
- Token revoked (user revokes access)
- Refresh token expires (after 6 months)
- User changes Google password
```

---

## ✅ OAuth Setup Verification

```
Setup Complete?
├─ credentials.json in module? ✓
├─ Can read credentials.json? ✓
├─ Authorization ran? ✓
├─ token.json created? ✓
├─ Can read token.json? ✓
├─ Module can import googleapi? ✓
├─ MagicMirror starts without error? ✓
└─ Calendar displays on mirror? ✓

If any ✗:
└─ See GOOGLE_OAUTH_SETUP.md troubleshooting
```

---

## 🎯 Simple User View

```
User's Perspective
├─ Download credentials from Google (1x)
├─ Run node authorize.js (1x)
├─ Sign in on browser (1x)
└─ Done!
   └─ Module automatically maintains tokens
   └─ No further action needed
```

---

## 🔍 What Happens Behind the Scenes

```
When you run: node authorize.js

1. Read credentials.json
   ├─ Extract client_id
   ├─ Extract client_secret
   └─ Extract redirect_uri (localhost:3000)

2. Generate authorization URL
   └─ URL contains:
      ├─ client_id
      ├─ redirect_uri
      ├─ response_type=code
      └─ scope=calendar

3. Start local HTTP server
   └─ Listen on localhost:3000

4. Open browser
   └─ User sees OAuth consent screen

5. User authorizes
   └─ Browser redirects to localhost:3000?code=XXXXX

6. Capture authorization code
   └─ From URL query parameter

7. Exchange code for tokens
   └─ POST to Google with:
      ├─ client_id
      ├─ client_secret
      ├─ code
      └─ redirect_uri

8. Receive tokens
   └─ access_token
   ├─ refresh_token
   ├─ expires_in
   └─ token_type

9. Save to token.json
   └─ For future use

10. Close local server
    └─ No longer needed
```

---

## 📱 Multi-Device Setup

```
Same credentials.json → Multiple MagicMirrors

Device 1
├─ Place credentials.json
├─ Run node authorize.js
├─ Create token.json
└─ Works!

Device 2
├─ Place credentials.json
├─ Run node authorize.js
├─ Create token.json (separate)
└─ Works!

Each device has:
├─ Same credentials.json (shared)
├─ Different token.json (unique)
└─ Can access same calendar
```

---

**This diagram shows the complete OAuth flow for MMM-GoogleCalendar Enhanced.**

See **GOOGLE_OAUTH_SETUP.md** for detailed step-by-step instructions.
