// Global Scope
// Local Scope

let textMessage = "Hello This is Abdul Hamid"; // Global Scope

function showMessage(userName) {
  let sayHello = `Hello ${userName}`; // Local Scope
  console.log(sayHello)
  console.log(textMessage); // Access Global Scope
}

showMessage("Abdul Hamid")

// for (let i = 0; i < 5; i++) {
//   console.log(i); // Local Scope
// }
// console.log(i); // Global Scope


// console.log(textMessage); // Access Global Scope

// Scope in JavaScript refers to the current context of code, which determines the accessibility of variables to JavaScript.

// The two types of scope are local and global

// Global variables are those declared outside of a block.

// Local variables are those declared inside of a block.
