function fibonacci(count) {
	const fib = [0, 1];
	for (let i = 2; i < count; i++) {
		const fibs =  fib[i - 1] + fib[i - 2];	
		fib.push(fibs);
	}
	return fib;
}
