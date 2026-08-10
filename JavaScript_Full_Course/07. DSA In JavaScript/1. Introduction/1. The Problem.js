/**
 * Interview answer guide:
 * - Say: "I would explain the core idea clearly, then describe the algorithm step by step."
 * - Add: "I would mention the time complexity, space complexity, and any important edge cases."
 * - If asked for confidence, mention: "I would also explain why this approach is a good fit for the problem."
 */

/**
 * Problem-solving mindset.
 *
 * This file introduces the first step in any algorithm lesson: understanding the
 * problem clearly before writing code. A strong solution starts with identifying
 * the input, expected output, and the simplest way to transform the data.
 *
 * Learning goals:
 * - break the problem into smaller pieces
 * - think about inputs and outputs before coding
 * - build a simple solution with clarity instead of rushing into complexity
 */

/**
 * Interview notes:
 * - Explain the core idea of the solution in one sentence.
 * - Mention the time complexity and the main trade-off.
 * - Be ready to discuss edge cases and how the code behaves under them.
 */


// Data Structure 👇
const studentsDatabase = ["jordan", "erick", "john", "michel"];

// Algorithm for finding a specific user
const findStudent = (allStudents, studentName) => {
  for (let i = 0; i < allStudents.length; i++) {
    if (allStudents[i] === studentName) {
      console.log(`Found ${studentName}`);
    }
  }
};

findStudent(studentsDatabase, "erick");
