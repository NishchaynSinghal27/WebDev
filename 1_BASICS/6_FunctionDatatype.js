var a=10; //var a store a datatype number
a=function hello(){
    console.log("Hello")
}
a();
console.log(a.toString()) // will print function code
//hello(): will give error

var x=function(a,b){ //this can be remove
    return a+b
}
var c=x(5,6)
console.log(c)
console.log(x(5,6))