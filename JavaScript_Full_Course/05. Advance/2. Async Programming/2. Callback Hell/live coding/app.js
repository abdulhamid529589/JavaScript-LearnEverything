/*
Concept Note:
This file demonstrates callback-based asynchronous programming in a more visual way.
It shows how one async operation can trigger another, and how the result is passed forward through callbacks.

What this code teaches:
- The flow of async functions through callbacks.
- How data is transformed step by step across async tasks.
- The importance of callback nesting in understanding async patterns.

Interview Q&A:
Q: What is a callback chain?
A: It is a sequence of callbacks where each function waits for the previous async task to finish before continuing.

Q: What is the drawback of callback-heavy code?
A: It becomes hard to read, debug, and maintain when many asynchronous steps are nested together.
*/

function callbackHell(callback) {
  setTimeout(() => {
    const data = 'Inside (callbackHell) Function'
    console.log(data)
    callback(data)
  }, 2000)
}

function firstFunc(data, callback) {
  setTimeout(() => {
    const processedData = `${data} - Processed First`
    console.log('Inside (firstFunc) Function')
    callback(processedData)
  }, 1000)
}

function secondFunc(data, callback) {
  setTimeout(() => {
    const processedData = `${data} - Processed Second`
    console.log('Inside (secondFunc) Function.')
    callback(processedData)
  }, 1500)
}

// Callback Hell
callbackHell((data) => {
  firstFunc(data, (processedData1) => {
    secondFunc(processedData1, (processedData2) => {
      console.log(`Final result of all functions: ${processedData2}`)
    })
  })
})
// -----------------------------------------------------

// ********* Example 2
// Callback is not always asynchronous

// This is the example of synchronous callback function
console.log('Start') // first

const numbers = [1, 2, 3, 4, 5]

numbers.forEach((r) => {
  console.log(r) // second
})

console.log('End') // third
// -----------------------------------------------------
