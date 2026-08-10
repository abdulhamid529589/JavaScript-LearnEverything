/*
Lesson: for...in Loop
Context: Exercise
File: 09. for in loop/exercise/app2.js

Purpose:
demonstrates how to iterate over enumerable properties of an object.

What this code is teaching:
- It shows the core syntax and behavior of this JavaScript feature.
- It explains how the code flows step by step and why each operation matters.
- It helps you understand the concept clearly for both coding and interviews.

Interview-style Q&A:
Q: What is this concept used for in real-world JavaScript?
A: It helps developers write cleaner, more maintainable code by simplifying common tasks such as formatting strings, handling data, or applying logic to collections.

Q: Why is this topic important for a junior developer to learn?
A: It is a core language feature that appears in everyday web development work, especially when building UI logic, data processing, and reusable functions.
*/

// Practice Set 1

let myInfo = {
    name : "Mohammad Abdul Hamid",
    age: 21,
    gender: "Male"
}

for (let key in myInfo) {
    console.log(`${key} = ${myInfo[key]}`)
}


// Practice Set 2

let abdulhamid = ["CST", "766", "7 Semester"]

for (let index in abdulhamid){
    console.log(`${index}: ${abdulhamid[index]}`)
}


// Practice Set 3

const myProperty = {
    programming : "Python",
    Development : "JavaScript",
    Android : "Java"
}

for (const property in myProperty){
    console.log(`${property} : ${myProperty[property]}`)
}

// Problem Set 4
const testResult = {
    Math : 90,
    Science : 85,
    History : 30,
    English : 92,
    Geography: 88
}


const calculateAverageScore = (scores) =>{
    let totalScore = 0;
    let numSubjects = 0;

    for (let subject in scores){
        totalScore += scores[subject]
        numSubjects ++;
    }

    return totalScore / numSubjects
}

const averageScore = calculateAverageScore(testResult)

console.log(averageScore)
