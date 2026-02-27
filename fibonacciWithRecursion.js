function fibonacci(count) {
	if (count === 0) return [];
	if (count === 1) return [0];
	const result = [0, 1];

	function build(remaining) {
		if (remaining <= 2) return;
		result.push(result[result.length - 1] + result[result.length - 2]);
		build(remaining - 1);
	}
	build(count);
	return result;
}

