/*
console.log(x)
//this will give reference error, let act as block scope
let x="Hello World"
console.log(x)
*/
{
    let message="Hello World"
    console.log(message)
    message="Hello I m changed world"
    console.log(message)
}
//console.log(message)  ---> give error as message is not defined
{
    let message = "Hello Coding Blocks";
    console.log(message);
}
/*
// We cannot do this incase of let
let message="Hello World"
let message="Hello Coding Blocks"
console.log(message)
*/
// Will work with var
var message = "Hello World";
console.log(message);
var message = "Hello Coding Blocks";
console.log(message);