/*
Concept Note:
This file demonstrates how to call an external API and render multiple posts in the browser.
It combines event handling, asynchronous requests, and DOM manipulation to build a small interactive example.

What this code teaches:
- How to attach event listeners to buttons.
- How to fetch data from an external endpoint.
- How to render multiple results dynamically into the page.

Interview Q&A:
Q: What is an API?
A: An API is a way for one application to communicate with another over a network.

Q: Why use forEach() after fetching data?
A: It lets you loop through the array of results and create UI output for each item.
*/

const btn = document.querySelector('.btn')
btn.addEventListener('click', makeRequest)

// ---------------------------------------
// function makeRequest() {
//   fetch("https://jsonplaceholder.typicode.com/posts/1")
//     .then((res) => {
//       if (!res.ok) new Error(res.statusText);
//       return res.json();
//     })
//     .then((data) => {
//       console.log(data.id);
//       console.log(data.title);
//       console.log(data.body);
//     })
//     .catch((error) => console.log(error));
// }
// ---------------------------------------

// ---------------------------------------
// Rendering content to the browser
// function makeRequest() {
//   fetch("https://jsonplaceholder.typicode.com/posts/1")
//     .then((res) => {
//       if (!res.ok) new Error(res.statusText);
//       return res.json();
//     })
//     .then((data) => {
//       document.querySelector(".id").innerHTML = data.id;
//       document.querySelector(".title").innerHTML = data.title;
//       document.querySelector(".body").innerHTML = data.body;
//     })
//     .catch((error) => console.log(error));
// }
// ---------------------------------------

// ---------------------------------------
// Rendering Multiple Data
function makeRequest() {
  fetch('https://jsonplaceholder.typicode.com/posts')
    .then((res) => {
      if (!res.ok) new Error(res.statusText)
      return res.json()
    })
    .then((data) => {
      let output = document.querySelector('.all-posts')
      data.forEach((element) => {
        output.innerHTML += `
            <div>ID: ${element.id} </div>
            <div>Title: ${element.title} </div>
            <div>Body: ${element.body} </div> </br>
            <hr>
        `
      })
    })
    .catch((error) => console.log(error))
}
// ---------------------------------------
