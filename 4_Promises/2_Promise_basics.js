let p=new Promise((res,rej)=>{
    let PromiseFulfil=true;
    setTimeout(()=>{
        console.log("Resolve ya reject call ho raha hai")
        if(PromiseFulfil) res();
        else rej();
    },3000)
})
p.then(function(){
    console.log("Promise poora")
}).catch(function(){
    console.log("Promise Poora nhi hua")
})