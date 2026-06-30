function hello(name,age){
    console.log(this,`Name:${name} and age :${age}`)
}
let obj1={a:1}
let obj2={b:2}
// 1. call
// function_name.call(context, argument1, arg2, arg3);
let x=hello.call(obj1,"Ajay",55)

hello.call(obj1,"Ram",20)
hello.call(obj2,"Yash",21)
//{ a: 1 } Name:Ajay and age :55
// { a: 1 } Name:Ram and age :20
// { b: 2 } Name:Yash and age :21