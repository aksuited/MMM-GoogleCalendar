/**
 * Example configuration for MMM-GoogleCalendar Enhanced
 * 
 * Add this to your MagicMirror config/config.js in the modules array
 */

{
	module: 'MMM-GoogleCalendar',
	header: 'My Calendar',
	position: 'top_left',
	config: {
		// Array of calendars to display
		calendars: [
			{
				// Display symbol (from Font Awesome)
				symbol: 'calendar-week',
				// Your Google Calendar ID (found in calendar settings)
				calendarID: 'your-email@gmail.com'
			},
			{
				symbol: 'calendar',
				calendarID: 'family-calendar-id@group.calendar.google.com'
			}
		],

		// Display options
		displaySymbol: true,           // Show calendar icons
		displayLocation: true,         // Show event location
		displayDescription: true,      // Show event description
		maximumNumberOfDays: 365,      // Look ahead this many days
		maximumEntries: 10,            // Show max this many events
		pastDaysInCalendar: 0,         // Show past events (days)
		showFullDayEventTime: false,   // Show time for all-day events
		coloredText: false,            // Color event text by calendar
		coloredBorder: false,          // Color event border by calendar
		coloredBackground: false,      // Color event background by calendar
		absoluteDates: false,          // Show absolute dates instead of relative
		fade: true,                    // Fade older events
		fadePoint: 0.25,               // Fade point (0-1)
		hidePrivate: false,            // Hide private events
		hideDescription: false,        // Hide event descriptions
		hideLocation: false,           // Hide event locations
		wrapLocationEvents: false,     // Wrap location text
		wrapDescriptionEvents: false,  // Wrap description text
		wrapEvents: false,             // Wrap event titles
		fetchInterval: 5 * 60 * 1000,  // Fetch interval (5 minutes)

		// Text replacement
		eventTitleReplace: {
			"Birthday of ": "",
			"'s birthday": "",
		},

		// Time/date formatting
		timeFormat: 'relative',        // 'relative' or 'HH:mm'
		dateFormat: 'MMM Do',
		dateEndFormat: 'MMM Do YYYY, h:mm a',
		fullDayEventDateFormat: 'MMM Do YYYY',
		language: config.language,

		// NEW: Write and event creation options
		enableEventCreation: true,     // Show button to create events
		enableEventModification: true, // Show edit buttons on events
		enableEventDeletion: true,     // Show delete buttons on events
	}
}

/**
 * Alternative minimal configuration
 */
{
	module: 'MMM-GoogleCalendar',
	position: 'top_left',
	config: {
		calendars: [
			{
				calendarID: 'your-email@gmail.com'
			}
		],
		enableEventCreation: false,
		enableEventModification: false,
		enableEventDeletion: false
	}
}

/**
 * Full-featured configuration for advanced users
 */
{
	module: 'MMM-GoogleCalendar',
	header: 'Complete Calendar System',
	position: 'top_left',
	config: {
		calendars: [
			{
				symbol: 'briefcase',
				calendarID: 'work-calendar@group.calendar.google.com'
			},
			{
				symbol: 'home',
				calendarID: 'family-calendar@group.calendar.google.com'
			},
			{
				symbol: 'heart',
				calendarID: 'personal-events@group.calendar.google.com'
			}
		],

		// Display settings
		displaySymbol: true,
		displayLocation: true,
		displayDescription: true,
		maximumNumberOfDays: 30,
		maximumEntries: 15,
		fade: true,
		fadePoint: 0.5,

		// Formatting
		timeFormat: 'HH:mm',
		dateFormat: 'ddd MMM D',
		dateEndFormat: 'ddd MMM D YYYY, HH:mm',

		// Write capabilities
		enableEventCreation: true,
		enableEventModification: true,
		enableEventDeletion: true,

		// Text replacements
		eventTitleReplace: {
			"Dr. ": "",
			"Mr. ": "",
		},

		// Language support
		language: 'en',
	}
}
