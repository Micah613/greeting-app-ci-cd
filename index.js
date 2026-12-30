function greet(name) {
	if (name === "") {
		throw new Error("Name cannot be empty");
	}
	return `Hello, ${name}!`;
}

module.exports = { greet };
