module.exports = {
	env: {
		node: true,
		es2021: true,
		browser: true,
	},
	extends: "eslint:recommended",
	parserOptions: {
		ecmaVersion: 2021,
		sourceType: "module",
	},
	rules: {
		"no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
		"no-console": "off",
		"prefer-const": "warn",
		"no-var": "warn",
		quotes: ["warn", "double"],
		semi: ["warn", "always"],
		indent: ["warn", 4],
		"comma-dangle": ["warn", "only-multiline"],
	},
	globals: {
		Module: "readonly",
		config: "readonly",
		moment: "readonly",
		MM: "readonly",
		moment_timezone: "readonly",
	},
};
