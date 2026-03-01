function sort(array) {
	for (let i = 0; i < array.length; i++) {
		if (array[i - 1] > array[i]) {
			[array[i - 1], array[i]] = [array[i], array[i - 1]];
			i = 0;
		}
	}
	return array;
}

console.log(sort([9, 4, 2, 5, 3, 8, 7, 1, 6]));