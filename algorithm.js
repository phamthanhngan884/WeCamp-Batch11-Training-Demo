const numbers = [8, 3, 10, 1, 6, 14, 4];

console.log("Original array:", numbers);

// 1. Linear Search
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }

  return -1;
}

// 2. Find Max
function findMax(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

// 3. Bubble Sort
function bubbleSort(arr) {
  let result = [...arr];

  for (let i = 0; i < result.length - 1; i++) {
    for (let j = 0; j < result.length - 1 - i; j++) {
      if (result[j] > result[j + 1]) {
        let temp = result[j];
        result[j] = result[j + 1];
        result[j + 1] = temp;
      }
    }
  }

  return result;
}

// 4. Binary Search
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    }

    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

// Use the algorithms
console.log("Index of 10 using Linear Search:", linearSearch(numbers, 10));

console.log("Maximum value in the array:", findMax(numbers));

const sortedNumbers = bubbleSort(numbers);
console.log("Array after Bubble Sort:", sortedNumbers);

console.log("Index of 10 using Binary Search:", binarySearch(sortedNumbers, 10));