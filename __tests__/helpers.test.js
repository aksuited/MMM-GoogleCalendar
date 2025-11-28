/**
 * Test suite for MMM-GoogleCalendar helpers
 */

const helpers = require("../helpers");

describe("Helper Functions", () => {
	describe("validateEventData", () => {
		test("should validate correct event data", () => {
			const eventData = {
				summary: "Test Event",
				startTime: "2025-02-01T10:00:00",
				endTime: "2025-02-01T11:00:00",
			};

			const result = helpers.validateEventData(eventData);
			expect(result.valid).toBe(true);
			expect(result.errors.length).toBe(0);
		});

		test("should reject missing summary", () => {
			const eventData = {
				startTime: "2025-02-01T10:00:00",
				endTime: "2025-02-01T11:00:00",
			};

			const result = helpers.validateEventData(eventData);
			expect(result.valid).toBe(false);
			expect(result.errors).toContain("Event title is required");
		});

		test("should reject missing start time", () => {
			const eventData = {
				summary: "Test Event",
				endTime: "2025-02-01T11:00:00",
			};

			const result = helpers.validateEventData(eventData);
			expect(result.valid).toBe(false);
			expect(result.errors).toContain("Start time is required");
		});

		test("should reject missing end time", () => {
			const eventData = {
				summary: "Test Event",
				startTime: "2025-02-01T10:00:00",
			};

			const result = helpers.validateEventData(eventData);
			expect(result.valid).toBe(false);
			expect(result.errors).toContain("End time is required");
		});

		test("should reject when end time is before start time", () => {
			const eventData = {
				summary: "Test Event",
				startTime: "2025-02-01T11:00:00",
				endTime: "2025-02-01T10:00:00",
			};

			const result = helpers.validateEventData(eventData);
			expect(result.valid).toBe(false);
			expect(result.errors).toContain("End time must be after start time");
		});
	});

	describe("formatAttendees", () => {
		test("should format string email addresses", () => {
			const attendees = ["john@example.com", "jane@example.com"];
			const result = helpers.formatAttendees(attendees);

			expect(result).toEqual([
				{ email: "john@example.com" },
				{ email: "jane@example.com" },
			]);
		});

		test("should format object attendees", () => {
			const attendees = [
				{ email: "john@example.com" },
				{ email: "jane@example.com" },
			];
			const result = helpers.formatAttendees(attendees);

			expect(result).toEqual(attendees);
		});

		test("should handle mixed format", () => {
			const attendees = [
				"john@example.com",
				{ email: "jane@example.com" },
			];
			const result = helpers.formatAttendees(attendees);

			expect(result).toEqual([
				{ email: "john@example.com" },
				{ email: "jane@example.com" },
			]);
		});

		test("should handle null or undefined", () => {
			expect(helpers.formatAttendees(null)).toEqual([]);
			expect(helpers.formatAttendees(undefined)).toEqual([]);
		});

		test("should handle empty array", () => {
			expect(helpers.formatAttendees([])).toEqual([]);
		});
	});

	describe("isFullDayEvent", () => {
		test("should identify full day events", () => {
			const event = {
				start: { date: "2025-02-01" },
				end: { date: "2025-02-02" },
			};

			expect(helpers.isFullDayEvent(event)).toBe(true);
		});

		test("should identify timed events", () => {
			const event = {
				start: { dateTime: "2025-02-01T10:00:00" },
				end: { dateTime: "2025-02-01T11:00:00" },
			};

			expect(helpers.isFullDayEvent(event)).toBe(false);
		});
	});

	describe("formatDate", () => {
		test("should format ISO date string", () => {
			const isoString = "2025-02-01T14:30:00";
			const result = helpers.formatDate(isoString);

			expect(result).toContain("Feb");
			expect(result).toContain("1");
			expect(result).toContain("2025");
		});
	});

	describe("getTimeZone", () => {
		test("should return valid timezone", () => {
			const tz = helpers.getTimeZone();
			expect(typeof tz).toBe("string");
			expect(tz.length).toBeGreaterThan(0);
		});
	});
});
