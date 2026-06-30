let p=new Promise((res,rej)=>{
    res()
})
p.then(()=>{
    console.log("Promise Poora hua")
    return 2;// Promise always returns a promise
}).then((data)=>{
    console.log("First Promise returned data",data)
    return data*2;
}).then((data)=>{
    console.log("Second Promise returned data",data)
}).catch(()=>{
    console.log("Promise toot gaya")
})

//similar to concept this, jasie hello ne ek function return kiya
let x=function hello(){
    console.log("hello")
    return function(){
        console.log("Hello everyone")
    }
}
x()
x()()
//another way of doing this
// let x=hello()
// x()