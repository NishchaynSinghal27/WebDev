//Var is a functional scope, they get hoisted
/* before hoisting or initial code of user*/
console.log(x)  // here x show undefined 
var x=10;
console.log(x)

HelloWorld() //here Hello will be shown
function HelloWorld(){
    console.log("Hello")
}
HelloWorld()

/*after hoisting code */
var x;

function helloWorld() {
    console.log("hello world!");
}

console.log(x);

x = 10;

console.log(x);

helloWorld();
helloWorld();