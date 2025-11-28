/**
 * Helper functions for MMM-GoogleCalendar
 */

/**
 * Check if an event is a full-day event
 * @param {Object} event - The event object from Google Calendar API
 * @returns {Boolean}
 */
function isFullDayEvent(event) {
	return !event.start.dateTime || !event.start.dateTime;
}

/**
 * Format an event for display
 * @param {Object} event - The event object from Google Calendar API
 * @returns {Object} Formatted event
 */
function formatEvent(event) {
	return {
		title: event.summary || "(No title)",
		startDate: event.start.dateTime || event.start.date,
		endDate: event.end.dateTime || event.end.date,
		fullDayEvent: isFullDayEvent(event),
		eventId: event.id,
		description: event.description || "",
		location: event.location || "",
		organizer: event.organizer?.email || "",
		attendees: event.attendees || [],
		htmlLink: event.htmlLink,
		transparency: event.transparency,
		visibility: event.visibility,
		status: event.status,
	};
}

/**
 * Validate event input
 * @param {Object} eventData - Event data to validate
 * @returns {Object} { valid: Boolean, errors: Array }
 */
function validateEventData(eventData) {
	const errors = [];

	if (!eventData.summary || eventData.summary.trim() === "") {
		errors.push("Event title is required");
	}

	if (!eventData.startTime) {
		errors.push("Start time is required");
	}

	if (!eventData.endTime) {
		errors.push("End time is required");
	}

	if (eventData.startTime && eventData.endTime) {
		const start = new Date(eventData.startTime);
		const end = new Date(eventData.endTime);

		if (start >= end) {
			errors.push("End time must be after start time");
		}
	}

	return {
		valid: errors.length === 0,
		errors,
	};
}

/**
 * Create attendee list for API
 * @param {Array} attendees - Array of attendee emails or objects
 * @returns {Array} Formatted attendee array
 */
function formatAttendees(attendees) {
	if (!attendees || !Array.isArray(attendees)) {
		return [];
	}

	return attendees.map((attendee) => {
		if (typeof attendee === "string") {
			return { email: attendee };
		}
		return attendee;
	});
}

/**
 * Convert ISO date string to readable format
 * @param {String} isoString - ISO date string
 * @returns {String} Formatted date
 */
function formatDate(isoString) {
	const date = new Date(isoString);
	const options = {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	};
	return date.toLocaleDateString("en-US", options);
}

/**
 * Get time zone for event
 * @returns {String} IANA time zone
 */
function getTimeZone() {
	return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

module.exports = {
	isFullDayEvent,
	formatEvent,
	validateEventData,
	formatAttendees,
	formatDate,
	getTimeZone,
};
