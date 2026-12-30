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
