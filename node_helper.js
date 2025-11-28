const NodeHelper = require("node_helper");
const fs = require("fs");
const path = require("path");
const { google } = require("googleapis");

module.exports = NodeHelper.create({
	start() {
		console.log("MMM-GoogleCalendar helper started...");
		this.calendar = null;
		this.config = {};
	},

	async socketNotificationReceived(notification, payload) {
		if (notification === "MMM_GOOGLE_CALENDAR_GET_EVENTS") {
			await this.getEvents(payload);
		} else if (notification === "MMM_GOOGLE_CALENDAR_ADD_EVENT") {
			await this.addEvent(payload);
		} else if (notification === "MMM_GOOGLE_CALENDAR_UPDATE_EVENT") {
			await this.updateEvent(payload);
		} else if (notification === "MMM_GOOGLE_CALENDAR_DELETE_EVENT") {
			await this.deleteEvent(payload);
		}
	},

	async authorize() {
		const TOKEN_PATH = path.join(__dirname, "token.json");
		const CREDENTIALS_PATH = path.join(__dirname, "credentials.json");

		try {
			// Check if credentials file exists
			if (!fs.existsSync(CREDENTIALS_PATH)) {
				throw new Error("credentials.json not found");
			}

			const content = fs.readFileSync(CREDENTIALS_PATH);
			const credentials = JSON.parse(content);

			if (!credentials.installed) {
				throw new Error(
					"Invalid credentials format. Expected 'installed' key."
				);
			}

			const { client_secret, client_id, redirect_uris } = credentials.installed;
			const oAuth2Client = new google.auth.OAuth2(
				client_id,
				client_secret,
				redirect_uris[0]
			);

			// Check if token exists
			if (!fs.existsSync(TOKEN_PATH)) {
				throw new Error("token.json not found. Please run: node authorize.js");
			}

			const tokenContent = fs.readFileSync(TOKEN_PATH);
			const token = JSON.parse(tokenContent);
			oAuth2Client.setCredentials(token);

			return oAuth2Client;
		} catch (error) {
			console.error("Authorization error:", error.message);
			this.sendSocketNotification("MMM_GOOGLE_CALENDAR_ERROR", {
				message: `Authorization failed: ${error.message}`,
			});
			throw error;
		}
	},

	async getEvents(payload) {
		try {
			const auth = await this.authorize();
			const calendar = google.calendar({ version: "v3", auth });

			const events = [];

			for (const calendarConfig of payload.calendars) {
				const response = await calendar.events.list({
					calendarId: calendarConfig.calendarID,
					timeMin: new Date(payload.startTime).toISOString(),
					timeMax: new Date(payload.endTime).toISOString(),
					singleEvents: true,
					orderBy: "startTime",
					showDeleted: false,
				});

				if (response.data.items) {
					events.push({
						calendar: calendarConfig.symbol || "calendar",
						items: response.data.items.map((event) => ({
							title: event.summary || "(No title)",
							startDate: event.start.dateTime || event.start.date,
							endDate: event.end.dateTime || event.end.date,
							fullDayEvent:
								!event.start.dateTime ||
								!event.end.dateTime ||
								event.transparency === "transparent",
							eventId: event.id,
							description: event.description || "",
							location: event.location || "",
							organizer: event.organizer?.email || "",
							attendees: event.attendees || [],
							htmlLink: event.htmlLink,
						})),
					});
				}
			}

			this.sendSocketNotification("MMM_GOOGLE_CALENDAR_EVENTS", events);
		} catch (error) {
			console.error("Failed to fetch events:", error);
			this.sendSocketNotification("MMM_GOOGLE_CALENDAR_ERROR", {
				message: `Failed to fetch events: ${error.message}`,
			});
		}
	},

	async addEvent(payload) {
		try {
			const auth = await this.authorize();
			const calendar = google.calendar({ version: "v3", auth });

			const event = {
				summary: payload.summary,
				description: payload.description || "",
				location: payload.location || "",
				start: {
					dateTime: payload.startTime,
					timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
				},
				end: {
					dateTime: payload.endTime,
					timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
				},
				attendees: payload.attendees || [],
				reminders: {
					useDefault: true,
				},
			};

			const response = await calendar.events.insert({
				calendarId: payload.calendarId,
				resource: event,
			});

			this.sendSocketNotification("MMM_GOOGLE_CALENDAR_EVENT_ADDED", {
				eventId: response.data.id,
				summary: response.data.summary,
				message: "Event created successfully",
			});
		} catch (error) {
			console.error("Failed to add event:", error);
			this.sendSocketNotification("MMM_GOOGLE_CALENDAR_ERROR", {
				message: `Failed to add event: ${error.message}`,
			});
		}
	},

	async updateEvent(payload) {
		try {
			const auth = await this.authorize();
			const calendar = google.calendar({ version: "v3", auth });

			// First, get the existing event
			const existingEvent = await calendar.events.get({
				calendarId: payload.calendarId,
				eventId: payload.eventId,
			});

			// Update the event properties
			const updatedEvent = {
				...existingEvent.data,
				summary: payload.summary || existingEvent.data.summary,
				description: payload.description || existingEvent.data.description,
				location: payload.location || existingEvent.data.location,
			};

			// Update time if provided
			if (payload.startTime) {
				updatedEvent.start = {
					dateTime: payload.startTime,
					timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
				};
			}

			if (payload.endTime) {
				updatedEvent.end = {
					dateTime: payload.endTime,
					timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
				};
			}

			const response = await calendar.events.update({
				calendarId: payload.calendarId,
				eventId: payload.eventId,
				resource: updatedEvent,
			});

			this.sendSocketNotification("MMM_GOOGLE_CALENDAR_EVENT_UPDATED", {
				eventId: response.data.id,
				summary: response.data.summary,
				message: "Event updated successfully",
			});
		} catch (error) {
			console.error("Failed to update event:", error);
			this.sendSocketNotification("MMM_GOOGLE_CALENDAR_ERROR", {
				message: `Failed to update event: ${error.message}`,
			});
		}
	},

	async deleteEvent(payload) {
		try {
			const auth = await this.authorize();
			const calendar = google.calendar({ version: "v3", auth });

			await calendar.events.delete({
				calendarId: payload.calendarId,
				eventId: payload.eventId,
			});

			this.sendSocketNotification("MMM_GOOGLE_CALENDAR_EVENT_DELETED", {
				eventId: payload.eventId,
				message: "Event deleted successfully",
			});
		} catch (error) {
			console.error("Failed to delete event:", error);
			this.sendSocketNotification("MMM_GOOGLE_CALENDAR_ERROR", {
				message: `Failed to delete event: ${error.message}`,
			});
		}
	},
});
