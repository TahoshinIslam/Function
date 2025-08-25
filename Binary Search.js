function binarySearch(arr, x) {
  let left = 0,
    right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === x) return mid;
    else if (arr[mid] < x) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

let arr = [2, 3, 4, 10, 40];
let x = 10;
console.log(binarySearch(arr, x));
// 3  (index of element 10)
