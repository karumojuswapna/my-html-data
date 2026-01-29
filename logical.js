//Logical Operator 
var x= 100
var y = 50
var z= 20
// if (x== y)
// {
//     document.write("x is equal to y")
// }
// else if ( x> y){
//     document.write("Blue Color ")
// }
// else if(y>z){
//     document.write("Red Color")
// }

if (x>y && x>z){
    document.write("x is big")
} else if( y>x || y>z){
    document.write("y is big")
}else{
    document.write("z is big")
}