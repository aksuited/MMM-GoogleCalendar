# MMM-GoogleCalendar Enhanced

**Enhanced version with full write and event creation capabilities**

This is an enhanced fork of the MMM-GoogleCalendar module that adds full write access and event creation/modification/deletion capabilities through the Google Calendar API.

## What's New in This Enhanced Version

### 1. **Full Write Access**
- Changed OAuth scope from `calendar.readonly` to `calendar` for full read-write access
- Allows creating, modifying, and deleting events

### 2. **Event Creation**
- New API endpoint to create events programmatically
- Supports event details: title, description, location, start/end times, attendees

### 3. **Event Modification**
- Update existing events with new information
- Modify event times, titles, descriptions, and locations

### 4. **Event Deletion**
- Delete unwanted events from Google Calendar

### 5. **Enhanced Configuration Options**
```javascript
{
  module: 'MMM-GoogleCalendar',
  config: {
    calendars: [
      {
        symbol: 'calendar-week',
        calendarID: 'your-calendar-id@group.calendar.google.com'
      }
    ],
    enableEventCreation: true,      // Show create event button
    enableEventModification: true,   // Show edit buttons on events
    enableEventDeletion: true,       // Show delete buttons on events
    maximumEntries: 10,
    displayLocation: true,
    displayDescription: true,
    // ... other options
  }
}
```

## Installation

### Prerequisites
- MagicMirror² installed
- Node.js version 22.14.0 or higher
- A Google account with access to Google Calendar

### Installation Steps

1. **Clone the repository:**
   ```bash
   cd ~/MagicMirror/modules
   git clone https://github.com/YOUR_USERNAME/MMM-GoogleCalendar.git
   cd MMM-GoogleCalendar
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Google Cloud Project:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project
   - Enable the Google Calendar API
   - Configure OAuth consent screen (set to Testing mode)
   - Add your Google account email as a test user
   - Create OAuth 2.0 Client ID credentials (Desktop application)
   - Download the credentials as `credentials.json` and place it in the module directory

4. **Authorize the module:**
   ```bash
   node authorize.js
   ```
   Follow the prompts to authorize the module with your Google account. This will create a `token.json` file.

5. **Add to MagicMirror config:**
   Edit `~/MagicMirror/config/config.js` and add:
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
       enableEventCreation: true,
       enableEventModification: true,
       enableEventDeletion: true
     }
   }
   ```

## Usage

### Creating Events

To create an event, use the socket notification:

```javascript
this.sendSocketNotification('MMM_GOOGLE_CALENDAR_ADD_EVENT', {
  calendarId: 'your-calendar-id@group.calendar.google.com',
  summary: 'Meeting Title',
  description: 'Meeting description',
  location: 'Conference Room A',
  startTime: '2025-01-15T14:00:00',
  endTime: '2025-01-15T15:00:00',
  attendees: [
    { email: 'person@example.com' },
    { email: 'another@example.com' }
  ]
});
```

### Updating Events

To update an existing event:

```javascript
this.sendSocketNotification('MMM_GOOGLE_CALENDAR_UPDATE_EVENT', {
  calendarId: 'your-calendar-id@group.calendar.google.com',
  eventId: 'event-id-from-google',
  summary: 'Updated Title',
  description: 'Updated description',
  startTime: '2025-01-15T16:00:00',
  endTime: '2025-01-15T17:00:00'
});
```

### Deleting Events

To delete an event:

```javascript
this.sendSocketNotification('MMM_GOOGLE_CALENDAR_DELETE_EVENT', {
  calendarId: 'your-calendar-id@group.calendar.google.com',
  eventId: 'event-id-from-google'
});
```

## Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `calendars` | Array | `[]` | Array of calendar objects with `symbol` and `calendarID` |
| `enableEventCreation` | Boolean | `false` | Show button to create new events |
| `enableEventModification` | Boolean | `false` | Show edit buttons on events |
| `enableEventDeletion` | Boolean | `false` | Show delete buttons on events |
| `maximumEntries` | Number | `10` | Maximum number of events to display |
| `maximumNumberOfDays` | Number | `365` | Number of days to look ahead |
| `displayLocation` | Boolean | `true` | Display event location |
| `displayDescription` | Boolean | `true` | Display event description |
| `displaySymbol` | Boolean | `true` | Display calendar symbol |
| `timeFormat` | String | `'relative'` | Format for time display ('relative' or 'HH:mm') |
| `dateFormat` | String | `'MMM Do'` | Format for dates |

## Socket Notifications

### Received Notifications
- `MMM_GOOGLE_CALENDAR_GET_EVENTS` - Fetch events from calendar
- `MMM_GOOGLE_CALENDAR_ADD_EVENT` - Create new event
- `MMM_GOOGLE_CALENDAR_UPDATE_EVENT` - Update existing event
- `MMM_GOOGLE_CALENDAR_DELETE_EVENT` - Delete event

### Sent Notifications
- `MMM_GOOGLE_CALENDAR_EVENTS` - Events fetched successfully
- `MMM_GOOGLE_CALENDAR_EVENT_ADDED` - Event created successfully
- `MMM_GOOGLE_CALENDAR_EVENT_UPDATED` - Event updated successfully
- `MMM_GOOGLE_CALENDAR_EVENT_DELETED` - Event deleted successfully
- `MMM_GOOGLE_CALENDAR_ERROR` - An error occurred

## Differences from Original

| Feature | Original | Enhanced |
|---------|----------|----------|
| Read Events | ✓ | ✓ |
| Create Events | ✗ | ✓ |
| Update Events | ✗ | ✓ |
| Delete Events | ✗ | ✓ |
| OAuth Scope | `calendar.readonly` | `calendar` |
| Write Access | No | Yes |

## Troubleshooting

### "Authorization failed: token.json not found"
- Run `node authorize.js` to generate the token

### "Authorization failed: credentials.json not found"
- Ensure you've downloaded credentials from Google Cloud Console
- Place the file as `credentials.json` in the module directory

### OAuth Scope Error
- The enhanced version uses the full `calendar` scope instead of `calendar.readonly`
- You may need to delete `token.json` and re-run `node authorize.js` after upgrading
- Then re-authorize in the browser when prompted

### Events Not Appearing
- Check that the calendar ID is correct
- Verify that the Google Calendar API is enabled in your Google Cloud Project
- Check MagicMirror logs for error messages: `pm2 logs mm`

## Publishing to Production

To remove "test" mode from your Google Cloud Project:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to OAuth consent screen
3. Click "Publish App"
4. Review and approve the permissions
5. Delete `token.json` and re-run `node authorize.js` to use production credentials

## Development

### Running Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - See LICENSE file for details

## Credits

- Original module by [randomBrainstormer](https://github.com/randomBrainstormer/MMM-GoogleCalendar)
- Enhanced with write and event creation capabilities
- Built for [MagicMirror²](https://magicmirror.builders/)
