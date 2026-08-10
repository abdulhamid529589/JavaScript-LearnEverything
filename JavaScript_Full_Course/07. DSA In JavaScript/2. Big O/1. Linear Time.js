/**
 * Interview answer guide:
 * - Say: "This solution runs in O(n) because it processes each element once."
 * - Add: "As the input grows, the runtime grows linearly."
 * - If asked for comparison, mention: "O(1) is better when access is direct, while O(n) is common for scanning."
 */

/**
 * Linear-time complexity.
 *
 * This example demonstrates a linear scan, where the work grows in direct
 * proportion to the size of the input. When the input becomes larger, the
 * runtime also grows steadily, which is why this pattern is called O(n).
 *
 * Learning goals:
 * - understand how loops over an array scale
 * - recognize the relationship between input size and runtime
 * - connect simple code to Big O notation
 */

/**
 * Interview notes:
 * - Be ready to explain what the notation means in simple language.
 * - Mention how runtime changes as input size grows.
 * - Compare the approach with a slower or faster alternative when asked.
 */


// -----------------------------------
// const groceries = ["milk", "bread", "eggs", "flour", "cheese", "sugar"];

// const searchForItem = (item) => {
//   for (let i = 0; i < groceries.length; i++) {
//     if (groceries[i] === item) {
//       console.log(`Found ${item}`);
//     }
//   }
// };

// searchForItem("eggs");
// -----------------------------------

const groceries = ["milk", "bread", "eggs", "flour", "cheese", "sugar"];

const searchForItem = (item) => {
  for (let i = 0; i < groceries.length; i++) {
    if (groceries[i] === item) {
      console.log(`Found ${item}`);
    }
  }

  for (let j = 0; j < groceries.length; j++) {
    if (groceries[j] === item) {
      console.log(`Found ${item} 2`);
    }
  }

  // n + n = 2n -> O(2n)
  // Drop the constant so it becomes O(n)
};

searchForItem("eggs");
