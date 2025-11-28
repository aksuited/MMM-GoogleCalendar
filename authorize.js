#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const { google } = require("googleapis");
const { createServer } = require("http");
const { URL } = require("url");
const open = require("open");

const CREDENTIALS_PATH = path.join(__dirname, "credentials.json");
const TOKEN_PATH = path.join(__dirname, "token.json");

// Updated scopes to include full calendar access (read, write, and event creation)
// calendar - Manage calendars and events
// calendar.readonly - Read-only access to calendars (deprecated in favor of full calendar scope)
const SCOPES = [
	"https://www.googleapis.com/auth/calendar",
];

/**
 * Load or request or refresh the authorization, saving the
 * credentials for later use.
 * @param {google.auth.OAuth2} authClient An authorized OAuth2 client.
 */
async function saveCredentials(authClient) {
	const payload = authClient.credentials;
	fs.writeFileSync(TOKEN_PATH, JSON.stringify(payload));
	console.log("Token stored to", TOKEN_PATH);
}

/**
 * Load previously authorized credentials from the save file.
 *
 * @returns {Promise<google.auth.OAuth2|null>}
 */
async function loadSavedCredentialsIfExist() {
	try {
		const content = fs.readFileSync(TOKEN_PATH);
		const credentials = JSON.parse(content);
		return google.auth.fromJSON(credentials);
	} catch (err) {
		return null;
	}
}

/**
 * Create an OAuth2 client with the given credentials, and then execute the
 * given callback function.
 * @param {Object} credentials The authorization client credentials.
 * @param {function} callback The callback to execute with the authorized client.
 */
async function authorize(credentials) {
	const { client_secret, client_id, redirect_uris } = credentials.installed;
	const oAuth2Client = new google.auth.OAuth2(
		client_id,
		client_secret,
		redirect_uris[0]
	);

	// Check if we have previously stored a token.
	const savedCredentials = await loadSavedCredentialsIfExist();
	if (savedCredentials) {
		oAuth2Client.setCredentials(savedCredentials.credentials);
		return oAuth2Client;
	}

	// Create a new token
	return new Promise((resolve, reject) => {
		// Create local server to receive redirect
		const server = createServer(async (req, res) => {
			const url = new URL(req.url, "http://localhost");
			const code = url.searchParams.get("code");

			if (code) {
				res.writeHead(200, { "Content-Type": "text/html" });
				res.end(
					"<html><body><h1>Authorization successful!</h1><p>You can close this window and return to the terminal.</p></body></html>"
				);

				server.close();

				try {
					const { tokens } = await oAuth2Client.getToken(code);
					oAuth2Client.setCredentials(tokens);
					await saveCredentials(oAuth2Client);
					resolve(oAuth2Client);
				} catch (err) {
					reject(err);
				}
			} else {
				res.writeHead(400, { "Content-Type": "text/html" });
				res.end(
					"<html><body><h1>Authorization failed!</h1><p>No authorization code received.</p></body></html>"
				);
				server.close();
				reject(new Error("No authorization code received"));
			}
		}).listen(3000, () => {
			const authUrl = oAuth2Client.generateAuthUrl({
				access_type: "offline",
				scope: SCOPES,
			});

			console.log("Authorize this app by visiting this url:");
			console.log(authUrl);
			console.log(
				"\nA browser window will open shortly. If it doesn't, copy and paste the URL above into your browser."
			);

			// Try to open browser automatically
			open(authUrl).catch(() => {
				// Silently fail if browser cannot be opened
			});
		});
	});
}

/**
 * Main entry point
 */
async function main() {
	try {
		// Load client secrets from a local file.
		if (!fs.existsSync(CREDENTIALS_PATH)) {
			console.error(
				"Error: credentials.json not found in the module directory."
			);
			console.error(
				"Please download credentials from Google Cloud Console and place them in the module directory."
			);
			process.exit(1);
		}

		const content = fs.readFileSync(CREDENTIALS_PATH);
		const credentials = JSON.parse(content);

		// Check for required fields in credentials
		if (!credentials.installed) {
			console.error("Error: credentials.json must contain an 'installed' key.");
			console.error(
				"Ensure you downloaded credentials for a 'Desktop application' from Google Cloud Console."
			);
			process.exit(1);
		}

		const auth = await authorize(credentials);
		console.log("Authorization complete. You can now use the module.");
	} catch (err) {
		console.error("Authorization failed:", err.message);
		process.exit(1);
	}
}

main();
