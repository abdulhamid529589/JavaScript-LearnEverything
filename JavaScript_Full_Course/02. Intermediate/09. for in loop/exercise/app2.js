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
