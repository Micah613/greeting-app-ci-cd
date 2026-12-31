const test = require("node:test");
const assert = require("node:assert");
const { greet } = require("./index");

test("greet returns a greeting", () => {
	assert.strictEqual(greet("Sam"), "Hello, Sam!");
});
test("greet throws an error for empty name", () => {
	assert.throws(() => greet(""), {
		message: "Name cannot be empty",
	});
});

test("greet throws an error for spaces only", () => {
	assert.throws(() => greet ("   "), {
		message: "Name cannot be empty",
	});
});

test("greet throws an error for non-string input", () => {
	assert.throws(() => greet(123), {
		message: "Name must be a string",
	});
});
