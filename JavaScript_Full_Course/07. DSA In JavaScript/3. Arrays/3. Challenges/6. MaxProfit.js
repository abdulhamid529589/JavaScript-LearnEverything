/**
 * Interview answer guide:
 * - Say: "I would first understand the input and output clearly, then choose the simplest approach that solves it."
 * - Add: "I would explain the time complexity and mention any edge cases such as empty input or duplicates."
 * - If asked for confidence, mention: "I would also discuss how this approach can be improved if needed."
 */

/**
 * Maximum profit challenge.
 *
 * This problem asks us to find the best possible gain from a list of prices by
 * selecting one buy day and one sell day. It introduces the idea of comparing
 * values while tracking the best result seen so far.
 *
 * Learning goals:
 * - practice tracking a running best answer
 * - compare values while keeping minimal state
 * - connect array reasoning to a real-world problem
 */

/**
 * Interview notes:
 * - Explain the problem in one sentence before describing the solution.
 * - Mention the time complexity and why it is efficient or inefficient.
 * - Be prepared to discuss edge cases like empty input or duplicate values.
 */


const maxProfit = (prices) => {
  let minPrice = prices[0]; // Assume the first day is the cheapest to buy
  let maxProfit = 0;

  for (let i = 1; i < prices.length; i++) {
    const currentPrice = prices[i];
    // console.log(currentPrice);

    // Update minimum price if a lower price is found
    minPrice = Math.min(minPrice, currentPrice);
    // console.log(minPrice);

    // Calculate potential profit for selling today
    const potentialProfit = currentPrice - minPrice;
    // console.log(potentialProfit);

    // Update maxProfit if a higher profit is found
    maxProfit = Math.max(maxProfit, potentialProfit);
    // console.log(maxProfit);
  }

  return maxProfit;
};

const prices = [7, 1, 5, 3, 6, 4];
const profit = maxProfit(prices);
console.log("Maximum profit:", profit);
