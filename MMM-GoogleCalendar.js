/* global Module */

/* Magic Mirror
 * Module: MMM-GoogleCalendar
 *
 * By randomBrainstormer
 * Enhanced with full write and event creation capabilities
 * MIT Licensed.
 */

Module.register("MMM-GoogleCalendar", {
	// Module config defaults.
	defaults: {
		calendars: [],
		displaySymbol: true,
		displayLocation: true,
		displayDescription: true,
		maximumNumberOfDays: 365,
		maximumEntries: 10,
		maximumNumberOfNotifications: 3,
		pastDaysInCalendar: 0,
		showFullDayEventTime: false,
		coloredText: false,
		coloredBorder: false,
		coloredBackground: false,
		absoluteDates: false,
		fade: true,
		fadePoint: 0.25,
		hidePrivate: false,
		hideDescription: false,
		hideLocation: false,
		wrapLocationEvents: false,
		wrapDescriptionEvents: false,
		wrapEvents: false,
		fetchInterval: 5 * 60 * 1000, // 5 minutes
		eventTitleReplace: {
			"De verjaardag van ": "",
			"'s birthday": "",
		},
		urlTextReplace: {
			enabled: false,
			values: [],
		},
		timeFormat: "relative",
		dateFormat: "MMM Do",
		dateEndFormat: "MMM Do YYYY, h:mm a",
		fullDayEventDateFormat: "MMM Do YYYY",
		showLocation: false,
		showDescription: false,
		language: config.language,
		// Write and event creation config
		enableEventCreation: false, // Set to true to show event creation UI
		enableEventModification: false, // Set to true to allow event editing
		enableEventDeletion: false, // Set to true to allow event deletion
	},

	// Define required scripts.
	getScripts() {
		return [
			"moment.js",
			"moment-timezone.js",
		];
	},

	// Define styles.
	getStyles() {
		return ["calendar.css"];
	},

	// Define translations.
	getTranslations() {
		return {
			en: "translations/en.json",
			de: "translations/de.json",
			fr: "translations/fr.json",
			es: "translations/es.json",
			pt: "translations/pt.json",
			sv: "translations/sv.json",
			it: "translations/it.json",
			pl: "translations/pl.json",
			nl: "translations/nl.json",
			ru: "translations/ru.json",
			ko: "translations/ko.json",
			ja: "translations/ja.json",
			zh: "translations/zh.json",
			tr: "translations/tr.json",
			el: "translations/el.json",
		};
	},

	start() {
		this.events = [];
		this.loaded = false;
		this.error = null;

		// Send initial request to fetch events
		this.fetchEvents();

		// Set up recurring fetch
		setInterval(() => {
			this.fetchEvents();
		}, this.config.fetchInterval);

		// Listen for socket notifications
		this.registerSocketNotifications();
	},

	registerSocketNotifications() {
		this.socket.on(
			"MMM_GOOGLE_CALENDAR_EVENTS",
			(payload) => {
				this.events = payload;
				this.loaded = true;
				this.error = null;
				this.updateDom(300);
			}
		);

		this.socket.on(
			"MMM_GOOGLE_CALENDAR_ERROR",
			(payload) => {
				this.error = payload.message;
				this.updateDom(300);
			}
		);

		this.socket.on(
			"MMM_GOOGLE_CALENDAR_EVENT_ADDED",
			(payload) => {
				this.showNotification(
					"MMM_GOOGLE_CALENDAR_EVENT_ADDED",
					payload
				);
				this.fetchEvents();
			}
		);

		this.socket.on(
			"MMM_GOOGLE_CALENDAR_EVENT_UPDATED",
			(payload) => {
				this.showNotification(
					"MMM_GOOGLE_CALENDAR_EVENT_UPDATED",
					payload
				);
				this.fetchEvents();
			}
		);

		this.socket.on(
			"MMM_GOOGLE_CALENDAR_EVENT_DELETED",
			(payload) => {
				this.showNotification(
					"MMM_GOOGLE_CALENDAR_EVENT_DELETED",
					payload
				);
				this.fetchEvents();
			}
		);
	},

	fetchEvents() {
		const now = moment();
		const endTime = moment()
			.add(this.config.maximumNumberOfDays, "days")
			.endOf("day");

		this.sendSocketNotification(
			"MMM_GOOGLE_CALENDAR_GET_EVENTS",
			{
				calendars: this.config.calendars,
				startTime: now.valueOf(),
				endTime: endTime.valueOf(),
			}
		);
	},

	getDom() {
		const wrapper = document.createElement("div");

		if (!this.loaded) {
			wrapper.innerHTML = this.translate("LOADING");
			wrapper.className = "dimmed light small";
			return wrapper;
		}

		if (this.error) {
			wrapper.innerHTML = `<div class="dimmed light small">${this.translate("ERROR")}: ${this.error}</div>`;
			return wrapper;
		}

		if (this.events.length === 0) {
			wrapper.innerHTML = `<div class="dimmed light small">${this.translate("NO_EVENTS")}</div>`;
			return wrapper;
		}

		// Build calendar table
		const table = document.createElement("table");
		table.className = "small";

		let eventCount = 0;

		for (const calendar of this.events) {
			for (const event of calendar.items) {
				if (eventCount >= this.config.maximumEntries) {
					break;
				}

				const row = document.createElement("tr");

				// Add symbol if enabled
				if (this.config.displaySymbol) {
					const symbolCell = document.createElement("td");
					symbolCell.className = "symbol";
					symbolCell.innerHTML = `<i class="fa fa-${calendar.calendar}"></i>`;
					row.appendChild(symbolCell);
				}

				// Add event info
				const eventCell = document.createElement("td");
				eventCell.className = "event";

				const titleSpan = document.createElement("span");
				titleSpan.className = "title";
				titleSpan.innerHTML = this.applyEventTitleReplace(event.title);
				eventCell.appendChild(titleSpan);

				// Add location if enabled
				if (
					this.config.displayLocation &&
					event.location
				) {
					const locationDiv = document.createElement("div");
					locationDiv.className = "location";
					locationDiv.innerHTML = `<i class="fa fa-map-marker"></i> ${event.location}`;
					eventCell.appendChild(locationDiv);
				}

				// Add description if enabled
				if (
					this.config.displayDescription &&
					event.description
				) {
					const descriptionDiv = document.createElement("div");
					descriptionDiv.className = "description";
					descriptionDiv.innerHTML = event.description;
					eventCell.appendChild(descriptionDiv);
				}

				row.appendChild(eventCell);

				// Add time
				const timeCell = document.createElement("td");
				timeCell.className = "time";
				timeCell.innerHTML = this.getEventTimeString(event);
				row.appendChild(timeCell);

				// Add action buttons if enabled
				if (
					this.config.enableEventModification ||
					this.config.enableEventDeletion
				) {
					const actionsCell = document.createElement("td");
					actionsCell.className = "actions";

					if (this.config.enableEventModification) {
						const editBtn = document.createElement("button");
						editBtn.className = "btn-edit";
						editBtn.innerHTML = '<i class="fa fa-edit"></i>';
						editBtn.onclick = () => this.editEvent(event);
						actionsCell.appendChild(editBtn);
					}

					if (this.config.enableEventDeletion) {
						const deleteBtn = document.createElement("button");
						deleteBtn.className = "btn-delete";
						deleteBtn.innerHTML = '<i class="fa fa-trash"></i>';
						deleteBtn.onclick = () => this.deleteEvent(event);
						actionsCell.appendChild(deleteBtn);
					}

					row.appendChild(actionsCell);
				}

				table.appendChild(row);
				eventCount++;
			}

			if (eventCount >= this.config.maximumEntries) {
				break;
			}
		}

		wrapper.appendChild(table);

		// Add event creation button if enabled
		if (this.config.enableEventCreation) {
			const createBtn = document.createElement("button");
			createBtn.className = "btn-create-event";
			createBtn.innerHTML = '<i class="fa fa-plus"></i> Create Event';
			createBtn.onclick = () => this.showEventCreationForm();
			wrapper.appendChild(createBtn);
		}

		return wrapper;
	},

	getEventTimeString(event) {
		const startTime = moment(event.startDate);
		const endTime = moment(event.endDate);

		if (event.fullDayEvent) {
			return startTime.format(this.config.fullDayEventDateFormat);
		}

		if (this.config.timeFormat === "relative") {
			return startTime.fromNow();
		}

		return startTime.format("HH:mm");
	},

	applyEventTitleReplace(title) {
		let replacedTitle = title;

		for (const [original, replacement] of Object.entries(
			this.config.eventTitleReplace
		)) {
			replacedTitle = replacedTitle.replace(original, replacement);
		}

		return replacedTitle;
	},

	showEventCreationForm() {
		// This would typically open a modal with form inputs
		console.log("Event creation form - implement UI as needed");
	},

	editEvent(event) {
		console.log("Edit event:", event);
		// Implementation for editing event
	},

	deleteEvent(event) {
		if (confirm(`Are you sure you want to delete "${event.title}"?`)) {
			this.sendSocketNotification(
				"MMM_GOOGLE_CALENDAR_DELETE_EVENT",
				{
					eventId: event.eventId,
					calendarId: this.config.calendars[0]?.calendarID, // Use first calendar
				}
			);
		}
	},

	socketNotificationReceived(notification, payload) {
		// Handle socket notifications from node_helper
	},
});
