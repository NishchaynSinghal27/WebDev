function fulfillHandler(){
    console.log("Promise fulfilled")
}
function rejectHandler(){
    console.log('Promise not fulfilled')
}
let p=new Promise((res,rej)=>{
    let PromiseFulfil=true;
    console.log("Resolve ya reject call ho raha hai")
    if(PromiseFulfil) res();
    else rej();
})
//mapping res and rej
//way 1->
//p.then(fulfillHandler,rejectHandler)
//way-2
//p.then(fulfillHandler).catch(rejectHandler)
console.log(".then ya .catch call ho raha hai")
p.then(fulfillHandler).catch(rejectHandler)