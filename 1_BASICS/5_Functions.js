function helloWorld(){
    console.log("Hello World")
}
helloWorld()
console.log(helloWorld)

function sum(a,b){
    console.log(a+b)
}
sum(5,10)

function differnce(a,b){
    return a-b;
}
differnce(10,5); // will not print anything as value is not asked to be printed--> clg(difference(10,5))
var x=differnce(10.2,5.1)
//var x=differnce() //output :NaN
console.log(x)
// x() -error as x is not a function
console.log(x.toFixed(4))