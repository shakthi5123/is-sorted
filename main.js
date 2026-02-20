
const arr = [1, 5, 3, 8];

function isSorted(arr) {
   for (let i = 0 ; i < arr.length - 1; i++) {
      if (arr[i] > arr[i + 1]) {
         return false;
      }
      return true;
   }
}

// what is the time complexity of this function? 

for (let i = 0; i < n; i++) {
   console.log(i);
}

for (let j = 0; j < n; j++) {
   console.log(j);
}

// ans is O(n) + O(n) = O(2n) = O(n)
//  Important Rule
// 	•	If loops are nested → multiply
// 	•	If loops are one after another → add

// question 2
for (let i = 0; i < n; i++) {
   console.log(i);
}

for (let j = 0; j < n * n; j++) {
   console.log(j);
}

// ans is O(n) + O(n^2) = O(n^2)
// over here We do NOT multiply. We compare growth rates.Between: n • n² Which grows faster when n becomes very large? n²

// Important Big-O Rule

// When adding:
// 	•	O(n) + O(n²) → O(n²)
// 	•	O(n²) + O(n³) → O(n³)
// 	•	O(log n) + O(n) → O(n)

// Keep the fastest growing term.

// question 3

for (let i = 0; i < n; i++) {
   console.log(i);
}

for (let j = 0; j < n; j++) {
   for (let k = 0; k < n; k++) {
      console.log(j, k);
   }
}

// First one is o(n) it runs n times and seconds is a nested loop so we have to multiple them and add with them with first in second one the outer loop is o(n) and the inner loop is o(n) we multiply them it becomes on2 so now o(n) + o(n2) so over here we dont add them we compare them we only keep the fasted growing the answer is o(n2) I am daam sure 