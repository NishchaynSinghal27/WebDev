function genFun(){
    function helloWorld(){
        console.log("Hello World")
    }
    //hello world return kiya hai call nhi kiya
    return helloWorld
    // dont write
    //  return helloWorld()
}
var fun=genFun(); //genFun() ek function return kr raha hai
//console.log(fun())
//output gives:
//Hello World
//undefined

//console.log(fun) //[Function: helloWorld]
fun(); //genFun() ne jo function return kiya hai usko call kiya hai
genFun()(); //both will give same output

function newFun(){
    function hello(a,b){
        return a+b
    }
    return hello
}

var a=newFun();
// console.log(a.hello(5,10)) incorrect 
console.log(a(1,2))
console.log(newFun()(1,2)) //also correct