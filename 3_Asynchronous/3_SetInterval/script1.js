//set interval provide id that we can stop it
let id=setInterval(function(){
    console.log("HI")
},1000) //after every 1 sec ye function dubara run karega
let id1=setInterval(function(){
    console.log("Hello")
},1000) //after every 1 sec ye function dubara run karega
console.log("id:",id,"id1:",id1);
setTimeout(()=>{
    clearInterval(id)
},5000) //clear or stop id after 5 sec