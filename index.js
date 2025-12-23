// //1-masala
// function longestPalindromicSubstring(s) {
//   let start = 0;
//   let maxLen = 1;

//   function expand(left, right) {
//     while (left >= 0 && right < s.length && s[left] === s[right]) {
//       if (right - left + 1 > maxLen) {
//         maxLen = right - left + 1;
//         start = left;
//       }
//       left--;
//       right++;
//     }
//   }

//   for (let i = 0; i < s.length; i++) {
//     expand(i, i);    
//     expand(i, i + 1); 
//   }

//   return s.substring(start, start + maxLen);
// }

// console.log(longestPalindromicSubstring("babad")); 
    
        
//     //2-masala
//     function rotateArray(arr, k) {
//   k = k % arr.length; 
//   return arr.slice(k).concat(arr.slice(0, k));
// }

// console.log(rotateArray([1, 2, 3, 4, 5], 2));

    
// 3-masala
// function twoSum(nums, target) {
//   const map = {};

//   for (let i = 0; i < nums.length; i++) {
//     let diff = target - nums[i];

//     if (map[diff] !== undefined) {
//       return [map[diff], i];
//     }

//     map[nums[i]] = i;
//   }
// }
// console.log(twoSum([2,7,11,15],9))


// 4-masala
// function isSumEqual(arr, n) {
//   let sum = 0;

//   for (let num of arr) {
//     sum += num;
//   }

//   return sum === n;
// }

// console.log(isSumEqual([2, 4, 1], 7)); 
// console.log(isSumEqual([2, 4, 2], 7)); 

//5-masala
// function arrayDifference(arr1, arr2) {
//   const set1 = new Set(arr1);
//   const set2 = new Set(arr2);
//   const result = [];

//   for (let x of set1) {
//     if (!set2.has(x)) result.push(x);
//   }

//   for (let x of set2) {
//     if (!set1.has(x)) result.push(x);
//   }

//   return result;
// }

// console.log(arrayDifference([2, 4, 1], [2, 3, 8]));

// 7-masala
// function mostFrequentElement(arr) {
//   let maxCount = 0;
//   let mostFrequent;

//   for (let i = 0; i < arr.length; i++) {
//     let count = 0;

//     for (let j = 0; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         count++;
//       }
//     }

//     if (count > maxCount) {
//       maxCount = count;
//       mostFrequent = arr[i];
//     }
//   }

//   return mostFrequent;
// }

// console.log(mostFrequentElement([1, 3, 1, 3, 2, 1]));

// 8-masala
// function incrementDigits(str) {
//   let result = "";

//   for (let char of str) {
//     if (char >= '0' && char <= '9') {
//       result += Number(char) + 1;
//     } else {
//       result += char;
//     }
//   }

//   return result;
// }

// console.log(incrementDigits("abc123"));

// 9-masala
// function longestIncreasingSubarray(arr) {
//   let maxLen = 1;
//   let currentLen = 1;

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > arr[i - 1]) {
//       currentLen++;
//     } else {
//       currentLen = 1;
//     }

//     if (currentLen > maxLen) {
//       maxLen = currentLen;
//     }
//   }

//   return maxLen;
// }

// console.log(longestIncreasingSubarray([10, 20, 30, 10, 40, 50, 52, 55, 6]));


// 10-masala
// function countOccurrences(arr) {
//   let result = {};

//   for (let num of arr) {
//     if (result[num]) {
//       result[num]++;
//     } else {
//       result[num] = 1;
//     }
//   }

//   return result;
// }

// console.log(countOccurrences([1, 2, 2, 3, 4, 4, 4, 5]));
