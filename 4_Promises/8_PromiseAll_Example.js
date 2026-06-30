let p1=new Promise((res,rej)=>{
    setTimeout(()=>{
        res("hello")
    },3000)
})
let p2=new Promise((res,rej)=>{
    setTimeout(()=>{
        res("world")
    },1000)
})
let p3=new Promise((res,rej)=>{
    let resolve=false;
    if(resolve) res("How Are You")
    else return rej("Nahi ho raha")
})

Promise.all([p1,p2,p3]).then((d)=>{
    console.log(d)
}).catch(msg=>console.log(msg))