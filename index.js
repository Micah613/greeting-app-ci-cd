function greet(name) {
	if (typeof name !== "string") {
		throw new TypeError("Name must be a string");
	}
	if (name.trim() === "") {
		throw new Error("Name cannot be empty");
	}
	return `Hello, ${name}!`;
}

module.exports = { greet };
