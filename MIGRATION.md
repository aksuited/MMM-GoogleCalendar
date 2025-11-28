# Migration Guide: Original MMM-GoogleCalendar → Enhanced Version

This guide helps you upgrade from the original MMM-GoogleCalendar to the enhanced version with write and event creation capabilities.

## What's Changed

### 1. OAuth Scope Changed
**Original:** `calendar.readonly` (read-only)
**Enhanced:** `calendar` (full read-write access)

### 2. New Features
- Create events
- Update events
- Delete events
- Event modification UI (optional)

### 3. New Dependencies
The enhanced version adds:
- `open` - Opens URLs in browser for OAuth flow

## Step-by-Step Migration

### Step 1: Backup Your Current Configuration
```bash
cd ~/MagicMirror/modules/MMM-GoogleCalendar
git log --oneline -1  # Note current version
cp -r . ../MMM-GoogleCalendar.backup
```

### Step 2: Replace Module Files
```bash
# Option A: Fresh clone of enhanced version
cd ~/MagicMirror/modules
rm -rf MMM-GoogleCalendar
git clone https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git

# Option B: Update existing installation
cd MMM-GoogleCalendar
git remote set-url origin https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
git fetch origin
git pull origin main
```

### Step 3: Delete Existing Token
The OAuth scope has changed, so you need to re-authorize:

```bash
cd ~/MagicMirror/modules/MMM-GoogleCalendar
rm token.json
```

### Step 4: Re-authorize
```bash
node authorize.js
```

Follow the authorization flow in your browser. A new `token.json` will be created with the new scope.

### Step 5: Install Dependencies
```bash
npm install
```

### Step 6: Update MagicMirror Config (Optional)
To use the new features, update `config/config.js`:

```javascript
{
  module: 'MMM-GoogleCalendar',
  header: 'My Calendar',
  position: 'top_left',
  config: {
    calendars: [
      {
        symbol: 'calendar-week',
        calendarID: 'your-calendar-id@group.calendar.google.com'
      }
    ],
    // NEW: Enable optional features
    enableEventCreation: false,      // Set to true if desired
    enableEventModification: false,  // Set to true if desired
    enableEventDeletion: false,      // Set to true if desired
    
    // ... rest of your existing config
  }
}
```

### Step 7: Restart MagicMirror
```bash
pm2 restart mm
# or
npm start  # if not using pm2
```

## Troubleshooting Migration Issues

### Issue: "Authorization failed: token.json not found"
**Solution:** Run `node authorize.js` again

### Issue: "Invalid OAuth scope" error
**Solution:** This shouldn't happen with this version, but if it does:
1. Delete `credentials.json` and `token.json`
2. Download fresh credentials from Google Cloud Console
3. Run `node authorize.js` again

### Issue: Events not showing after upgrade
**Solution:** 
1. Check calendar ID is correct
2. Verify Google Calendar API is still enabled
3. Check MagicMirror logs: `pm2 logs mm`
4. Try restarting: `pm2 restart mm`

### Issue: "Module not found" errors
**Solution:** Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

## Rollback (If Needed)

If you need to revert to the original version:

```bash
cd ~/MagicMirror/modules/MMM-GoogleCalendar
git remote set-url origin https://github.com/randomBrainstormer/MMM-GoogleCalendar.git
git pull origin main
rm token.json
node authorize.js
npm install
```

## Verifying the Upgrade

Check that the enhanced version is working:

1. **Events Display:** Calendar should show events as before
2. **No Errors:** Check `pm2 logs mm` for errors
3. **New Features:** If enabled, check for Create/Edit/Delete buttons

## Configuration Comparison

| Setting | Original | Enhanced | Notes |
|---------|----------|----------|-------|
| `calendars` | ✓ | ✓ | Unchanged |
| `maximumEntries` | ✓ | ✓ | Unchanged |
| `displayLocation` | ✓ | ✓ | Unchanged |
| `enableEventCreation` | ✗ | ✓ | New |
| `enableEventModification` | ✗ | ✓ | New |
| `enableEventDeletion` | ✗ | ✓ | New |

## API Compatibility

### Breaking Changes: NONE
The enhanced version maintains full backward compatibility with the original version's configuration options.

### New APIs (Optional)
```javascript
// New socket notifications available:
"MMM_GOOGLE_CALENDAR_ADD_EVENT"
"MMM_GOOGLE_CALENDAR_UPDATE_EVENT"
"MMM_GOOGLE_CALENDAR_DELETE_EVENT"

// See API.md for details
```

## Performance Considerations

The enhanced version may use slightly more resources due to:
- Additional UI elements (buttons)
- Event modification capabilities
- New helper functions

Performance impact is minimal for typical usage.

## Support

For issues during migration:
1. Check the [Troubleshooting](README.md#troubleshooting) section in README.md
2. Review [API.md](API.md) for API-related issues
3. Check MagicMirror logs: `pm2 logs mm`
4. Open an issue on GitHub with details

## What's Next

After successful migration:
1. Explore new features (if enabled)
2. Review [API.md](API.md) for advanced usage
3. Consider publishing your Google app (see README)
4. Contribute improvements back to the project

---

**Note:** The original module by randomBrainstormer will continue to work. This enhanced version is a fork with additional capabilities while maintaining compatibility with existing configurations.
