# MMM-GoogleCalendar Enhanced - API Documentation

## Socket Notifications

### Client to Server (Module → Node Helper)

#### MMM_GOOGLE_CALENDAR_GET_EVENTS
Fetch events from Google Calendar within a date range.

**Payload:**
```javascript
{
  calendars: [
    {
      calendarID: "your-calendar-id@group.calendar.google.com",
      symbol: "calendar-week"
    }
  ],
  startTime: 1609459200000,  // Unix timestamp (ms)
  endTime: 1612137600000     // Unix timestamp (ms)
}
```

**Response:** `MMM_GOOGLE_CALENDAR_EVENTS`

---

#### MMM_GOOGLE_CALENDAR_ADD_EVENT
Create a new event in Google Calendar.

**Payload:**
```javascript
{
  calendarId: "your-calendar-id@group.calendar.google.com",
  summary: "Meeting with Team",
  description: "Discuss Q1 roadmap",
  location: "Conference Room A",
  startTime: "2025-02-01T14:00:00",  // ISO 8601 format
  endTime: "2025-02-01T15:00:00",
  attendees: [
    { email: "john@example.com" },
    { email: "jane@example.com" }
  ]
}
```

**Response:** `MMM_GOOGLE_CALENDAR_EVENT_ADDED`
```javascript
{
  eventId: "event-id-123",
  summary: "Meeting with Team",
  message: "Event created successfully"
}
```

---

#### MMM_GOOGLE_CALENDAR_UPDATE_EVENT
Update an existing event.

**Payload:**
```javascript
{
  calendarId: "your-calendar-id@group.calendar.google.com",
  eventId: "event-id-123",
  summary: "Updated Meeting Title",
  description: "Updated description",
  location: "Conference Room B",
  startTime: "2025-02-01T15:00:00",
  endTime: "2025-02-01T16:00:00"
}
```

**Response:** `MMM_GOOGLE_CALENDAR_EVENT_UPDATED`
```javascript
{
  eventId: "event-id-123",
  summary: "Updated Meeting Title",
  message: "Event updated successfully"
}
```

---

#### MMM_GOOGLE_CALENDAR_DELETE_EVENT
Delete an event from Google Calendar.

**Payload:**
```javascript
{
  calendarId: "your-calendar-id@group.calendar.google.com",
  eventId: "event-id-123"
}
```

**Response:** `MMM_GOOGLE_CALENDAR_EVENT_DELETED`
```javascript
{
  eventId: "event-id-123",
  message: "Event deleted successfully"
}
```

---

### Server to Client (Node Helper → Module)

#### MMM_GOOGLE_CALENDAR_EVENTS
Events fetched successfully.

**Payload:**
```javascript
[
  {
    calendar: "calendar-week",
    items: [
      {
        title: "Team Meeting",
        startDate: "2025-02-01T14:00:00",
        endDate: "2025-02-01T15:00:00",
        fullDayEvent: false,
        eventId: "event-123",
        description: "Discuss quarterly goals",
        location: "Room 101",
        organizer: "manager@example.com",
        attendees: [
          { email: "person1@example.com" },
          { email: "person2@example.com" }
        ],
        htmlLink: "https://calendar.google.com/calendar/..."
      }
    ]
  }
]
```

---

#### MMM_GOOGLE_CALENDAR_EVENT_ADDED
Event created successfully.

---

#### MMM_GOOGLE_CALENDAR_EVENT_UPDATED
Event updated successfully.

---

#### MMM_GOOGLE_CALENDAR_EVENT_DELETED
Event deleted successfully.

---

#### MMM_GOOGLE_CALENDAR_ERROR
An error occurred.

**Payload:**
```javascript
{
  message: "Error description"
}
```

Possible errors:
- "Authorization failed: credentials.json not found"
- "Authorization failed: token.json not found"
- "Failed to fetch events: [reason]"
- "Failed to add event: [reason]"
- "Failed to update event: [reason]"
- "Failed to delete event: [reason]"

---

## JavaScript API Examples

### Create an Event from Another Module

```javascript
// Sending from another module
this.sendNotification("SHOW_GOOGLE_CALENDAR_EVENT_FORM", {
  calendarId: "your-calendar-id@group.calendar.google.com"
});

// Or directly send to MMM-GoogleCalendar
var payload = {
  calendarId: "your-calendar-id@group.calendar.google.com",
  summary: "Dentist Appointment",
  description: "Regular checkup",
  location: "Dr. Smith's Office",
  startTime: "2025-02-15T10:00:00",
  endTime: "2025-02-15T11:00:00"
};

this.sendNotification("MMM_GOOGLE_CALENDAR_ADD_EVENT", payload);
```

### Update an Event

```javascript
var payload = {
  calendarId: "your-calendar-id@group.calendar.google.com",
  eventId: "existing-event-id",
  summary: "Updated Dentist Appointment",
  startTime: "2025-02-15T14:00:00",
  endTime: "2025-02-15T15:00:00"
};

this.sendNotification("MMM_GOOGLE_CALENDAR_UPDATE_EVENT", payload);
```

### Delete an Event

```javascript
var payload = {
  calendarId: "your-calendar-id@group.calendar.google.com",
  eventId: "event-to-delete-id"
};

this.sendNotification("MMM_GOOGLE_CALENDAR_DELETE_EVENT", payload);
```

### Listen for Events

```javascript
Module.register("MyModule", {
  notificationReceived(notification, payload) {
    if (notification === "MMM_GOOGLE_CALENDAR_EVENT_ADDED") {
      console.log("Event created:", payload);
    } else if (notification === "MMM_GOOGLE_CALENDAR_ERROR") {
      console.error("Calendar error:", payload.message);
    }
  }
});
```

---

## Helper Functions

### formatEvent(event)
Formats a Google Calendar event object into a display-friendly format.

```javascript
const helpers = require("helpers");
const formatted = helpers.formatEvent(googleEvent);
```

### validateEventData(eventData)
Validates event data before sending to Google Calendar API.

```javascript
const helpers = require("helpers");
const validation = helpers.validateEventData({
  summary: "My Event",
  startTime: "2025-02-01T10:00:00",
  endTime: "2025-02-01T11:00:00"
});

if (!validation.valid) {
  console.error("Validation errors:", validation.errors);
}
```

### formatAttendees(attendees)
Converts attendee list to proper format for Google Calendar API.

```javascript
const helpers = require("helpers");
const formatted = helpers.formatAttendees([
  "john@example.com",
  { email: "jane@example.com" }
]);
```

### formatDate(isoString)
Converts ISO date string to readable format.

```javascript
const helpers = require("helpers");
const readable = helpers.formatDate("2025-02-01T14:00:00");
// Returns: "Feb 1, 2025, 02:00 PM"
```

### getTimeZone()
Gets the system's timezone for event creation.

```javascript
const helpers = require("helpers");
const tz = helpers.getTimeZone();
// Returns: "America/New_York" or equivalent
```

---

## Configuration Reference

```javascript
config: {
  // Calendar sources
  calendars: [
    {
      symbol: "calendar-week",        // Font Awesome icon
      calendarID: "calendar@group.calendar.google.com"
    }
  ],

  // Display options
  displaySymbol: true,
  displayLocation: true,
  displayDescription: true,
  maximumEntries: 10,
  maximumNumberOfDays: 365,

  // Write capabilities (NEW)
  enableEventCreation: true,
  enableEventModification: true,
  enableEventDeletion: true,

  // Formatting
  timeFormat: "relative",             // "relative" or "HH:mm"
  dateFormat: "MMM Do",
  fullDayEventDateFormat: "MMM Do YYYY",

  // Other options
  fadePoint: 0.25,
  language: "en"
}
```

---

## Error Handling

All errors are sent via `MMM_GOOGLE_CALENDAR_ERROR` notification.

**Common errors and solutions:**

| Error | Solution |
|-------|----------|
| "credentials.json not found" | Download credentials from Google Cloud Console |
| "token.json not found" | Run `node authorize.js` |
| "Failed to fetch events" | Check calendar ID is correct, API is enabled |
| "Authorization failed" | Delete token.json and re-authorize |
| "Invalid event data" | Ensure required fields (summary, times) are provided |

---

## Performance Considerations

- Events are fetched every 5 minutes by default (configurable)
- Keep `maximumEntries` reasonable for better performance
- Use `maximumNumberOfDays` to limit the time range queried
- Calendar operations (create/update/delete) may take 1-2 seconds

---

## OAuth Scopes

This enhanced version uses the full `calendar` scope:
- **Scope:** `https://www.googleapis.com/auth/calendar`
- **Permissions:** Read, write, and delete access to calendars and events

Previous versions used `calendar.readonly` (read-only). Upgrading requires re-authorization.

---

## Security Notes

1. **credentials.json** contains sensitive information - keep it private
2. **token.json** contains your refresh token - protect this file
3. Only share calendar IDs, never credentials files
4. Review authorized apps regularly in Google Account settings
