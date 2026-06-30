var a=setInterval((name)=>{
    console.log(name)
},1000,"heisenburg")
setTimeout(()=>{
    clearInterval(a)
},5000)