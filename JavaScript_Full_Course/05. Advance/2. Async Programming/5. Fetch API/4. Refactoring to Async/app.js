/*
Concept Note:
This file refactors earlier fetch examples to use async/await for cleaner asynchronous code.
The code fetches multiple posts and renders them after the network response resolves.

What this code teaches:
- How async/await can be used with fetch().
- Why the code becomes easier to read than promise chaining.
- How to display fetched data inside the DOM.

Interview Q&A:
Q: Why refactor fetching code to async/await?
A: It makes the asynchronous flow easier to follow and reduces callback complexity.

Q: What happens if the API request fails?
A: The catch block will handle the error and prevent the app from crashing.
*/

const btn = document.querySelector('.btn').addEventListener('click', render)

async function render() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts')
    if (!response) throw Error(response.statusText)
    const data = await response.json()
    let output = document.querySelector('.all-posts')
    data.forEach((element) => {
      output.innerHTML += `
        <div>ID: ${element.id} </div>
        <div>Title: ${element.title} </div>
        <div>Body: ${element.body} </div> </br>
        <hr>
    `
    })
  } catch (error) {
    console.log(error)
  }
}
