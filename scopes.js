// global scope 
var apple="red"
let orange="yellow"
const grapes= "black"

function fruit(){
    document.write(apple + "<br>")
    document.write(orange + "<br>")
    document.write(grapes + "<br>")
}
fruit()

// Function scope 

function fruit(){
    let x= 20
    var y= 15
    const z="swap"
    document.write(x + "<br>")
    document.write(y + "<br>")
    document.write(grapes + "<br>")
}
fruit()

//Block Scope
function sport(){
    if(10<20){
        var tennis="sania"
        let cricket= "virat"
        document.write(cricket + "<br>")
    }
    // document.write(cricket) // it shows error it excutes only the blocks
    document.write(tennis)
}
sport()

//Function Expression
var a= function apple(){
    document.write("red in color <br>")
}

a()
// Anonymous Expression
var b= function(){
    document.write("this is anonymous function")
}
b()

//Function with parameter with return value
function score(a,b){
    return a+ b +"<br>"
}
document.write(score(10,20))
document.write(score(100,200))


var username =prompt("please enter your name")
function guest(myfriend){
    document.write("hello my friend " + myfriend)
}
guest(username)
