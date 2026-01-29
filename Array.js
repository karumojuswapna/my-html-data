let fruits= ["mango", "apple", "banana"]
console.log (fruits) // to sho o/p in console
 
document.write(fruits) //to show on ui

//key-value pair
const games= { 
    cricket: 'dhoni',
    football: 'racer'
} 
console.log(games )
console.log(typeof games)


//push method 
let collection=["football","cricket"]
collection.push("socer")
document.write(collection + "<br>")
document.write(collection.length + "<br>")

//pop() method
let subject=["math","computer","science"]
somewhere= subjects.pop()
document.write(subjects + "<br>")
document.write(somewhere + "<br>")

//shift() method
let subjects=["math","computer","science"]
document.write(subjects.length + "<br>")
somewhere= subjects.shift()
document.write(subjects + "<br>")
document.write(subjects.length + "<br>")
document.write(somewhere + "<br>")

//unshift() method

let scores= [10,20,30,40]
scores.unshift("amar", 19)
document.write(scores + "<br>")



