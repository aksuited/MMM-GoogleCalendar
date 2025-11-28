module.exports = {
	displayName: "MMM-GoogleCalendar",
	testEnvironment: "node",
	testMatch: ["**/__tests__/**/*.test.js"],
	collectCoverageFrom: [
		"helpers.js",
		"!node_modules/",
	],
	coverageThreshold: {
		global: {
			statements: 70,
			branches: 70,
			functions: 70,
			lines: 70,
		},
	},
};
