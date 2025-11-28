# MMM-GoogleCalendar Enhanced - Quick Start Guide

Get the enhanced Google Calendar module running in 10 minutes!

## Prerequisites

- MagicMirror² installed
- Node.js 22.14.0 or higher
- Google account with Google Calendar

## Installation (5 minutes)

### 1. Clone the Repository
```bash
cd ~/MagicMirror/modules
git clone https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
cd MMM-GoogleCalendar
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Get Google Credentials (3 minutes)

Visit [Google Cloud Console](https://console.cloud.google.com/):

1. Create a new project
2. Enable Google Calendar API
3. Create OAuth 2.0 Desktop credentials
4. Download as `credentials.json` → place in module directory

### 4. Authorize (1 minute)
```bash
node authorize.js
```
A browser window will open. Sign in and grant permissions. Done!

### 5. Add to Config
Edit `~/MagicMirror/config/config.js`:

```javascript
{
  module: 'MMM-GoogleCalendar',
  position: 'top_left',
  config: {
    calendars: [
      {
        calendarID: 'your-email@gmail.com'
      }
    ]
  }
}
```

### 6. Restart MagicMirror
```bash
pm2 restart mm
```

✅ **Done!** Your calendar should now appear on the mirror.

---

## Finding Your Calendar ID

1. Visit https://calendar.google.com
2. Settings (gear icon) → Settings
3. Your calendar → Integrate calendar
4. Copy the Calendar ID

---

## Enable Write Features (Optional)

To use event creation/editing/deletion:

```javascript
{
  module: 'MMM-GoogleCalendar',
  config: {
    calendars: [
      {
        calendarID: 'your-email@gmail.com'
      }
    ],
    enableEventCreation: true,
    enableEventModification: true,
    enableEventDeletion: true
  }
}
```

---

## Create an Event Programmatically

From another module:

```javascript
this.sendNotification("MMM_GOOGLE_CALENDAR_ADD_EVENT", {
  calendarId: 'your-email@gmail.com',
  summary: 'My Event',
  startTime: '2025-02-01T14:00:00',
  endTime: '2025-02-01T15:00:00'
});
```

---

## Common Issues

| Problem | Solution |
|---------|----------|
| "credentials.json not found" | Download from Google Cloud Console |
| "token.json not found" | Run `node authorize.js` |
| Events not showing | Verify calendar ID, check logs: `pm2 logs mm` |
| "Browser didn't open" | Copy the URL from terminal and paste in browser manually |

---

## Next Steps

- Read full [README.md](README.md) for all options
- Check [API.md](API.md) for advanced usage
- Review [config-example.js](config-example.js) for more examples
- Upgrade from original? See [MIGRATION.md](MIGRATION.md)

---

## Help

- **Errors in logs?** Run: `pm2 logs mm`
- **Need to re-authorize?** Delete `token.json` and run `node authorize.js`
- **Still stuck?** Check the [Troubleshooting](README.md#troubleshooting) section

---

**Ready?** Start with Step 1 above! 🚀
