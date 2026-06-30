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
Promise.race([p1,p2]).then((d)=>{
    console.log(d)
}).catch(msg=>console.log(msg))