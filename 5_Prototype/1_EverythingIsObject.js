let obj={
    a: 1,
    b: "Hello I am b"
}
obj.c="I am getting added to obj"
console.log(obj.b)
console.log(obj)

function fun(){
    console.log("Fun")
}
fun();
console.log(fun.meraObject);// undefined

// Lekin it can still work like an object
fun.meraObject = "I am an object inside function";
console.log(fun.meraObject) //in case of function it works
// in JS everything is an Object
let a=1;
a.myobj="hello";
console.log(a.myobj) // it give undefined
// for this we need to add in its prototype ie Number.prototype
Number.prototype.myobj="hello";
console.log(a.myobj)