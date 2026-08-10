/*
Concept Note:
This file extends the fetch concept to reading JSON data from an endpoint.
It demonstrates how response.json() parses the response into usable JavaScript objects.

What this code teaches:
- How fetch retrieves JSON data.
- How response.json() parses the payload.
- How the data can be displayed in the browser.

Interview Q&A:
Q: What is the difference between response.text() and response.json()?
A: response.text() returns the body as a string, while response.json() parses it into a JavaScript object.

Q: Why is error handling important in fetch requests?
A: Network or server issues can cause failures, and error handling prevents broken UI behavior.
*/

const result = document.querySelector('.result')

async function renderData() {
  try {
    const response = await fetch('data.json')
    if (!response.ok) throw Error(response.statusText)
    const data = await response.json()
    result.textContent = data.name
    // result.textContent = data.roll;
  } catch (error) {
    console.log(error)
  }
}

renderData()
