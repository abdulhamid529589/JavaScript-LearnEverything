/*
Concept Note:
This file introduces the Fetch API for reading a text file from the server.
It shows how JavaScript can request data asynchronously and then update the browser with the response content.

What this code teaches:
- How fetch() sends a network request.
- How response.text() reads the response body as text.
- How async/await simplifies handling network requests.

Interview Q&A:
Q: What does fetch() return?
A: It returns a Promise that resolves to a Response object.

Q: Why check response.ok?
A: It helps detect unsuccessful HTTP responses before trying to read the body.
*/

// ---------------------------------------
// const promiseObj = fetch("text.txt");
// console.log(promiseObj);
// // promiseObj.then((res) => console.log(res));
// promiseObj
//   .then((res) => {
//     // text method returns promise, if resolved will return text representation of body.
//     return res.text();
//   })
//   .then((data) => console.log(data));
// ---------------------------------------

// ---------------------------------------
// Removing Clutters
// fetch("text.txt")
//   .then((res) => res.text())
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));
// ---------------------------------------

// ---------------------------------------
// Handling Errors
// -> Fetch API promise only rejects when we have network error (not in other cases).

// This is not a network error 👇
// fetch("texxxxxt.txt")
//   .then((res) => res.text())
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));
// ---------------------------------------

// ---------------------------------------
// Handling Errors (Real Code)

// fetch("texxxxxt.txt")
//   .then((res) => {
//     if (!res.ok) throw Error(res.statusText);
//     return res.text();
//   })
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));
// ---------------------------------------

// ---------------------------------------
// Displaying Results to the (browser)

// const result = document.querySelector(".result");

// fetch("text.txt")
//   .then((res) => {
//     if (!res.ok) throw Error(res.statusText);
//     return res.text();
//   })
//   .then((data) => (result.innerHTML = data))
//   .catch((err) => console.log(err));
// ---------------------------------------

// ---------------------------------------
// Using async/await (without Error Handling)
// const result = document.querySelector(".result");

// async function readData() {
//   const response = await fetch("text.txt");
//   const data = await response.text();
//   result.textContent = data;
// }

// readData();
// ---------------------------------------

// ---------------------------------------
// Using async/await (With Error Handling)
const result = document.querySelector('.result')

async function readData() {
  try {
    const response = await fetch('text.txt')
    if (!response.ok) throw Error(response.statusText)
    const data = await response.text()
    result.textContent = data
  } catch (error) {
    console.log(error)
  }
}

readData()
