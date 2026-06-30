function MaggieLana(cb){
    console.log("Maggi lene gaye");
    setTimeout(()=>{
        console.log("Maggie aa gayi")
        cb(MaggiKhana) // cb-> maggiBanana function ko call krdo
    },2000)
}
function MaggiBanana(cb){
    console.log("Maggi banana start");
    setTimeout(()=>{
        console.log("Maggie tayar ki")
        cb()
    },2000)
    console.log("Kitchen gaye")
}
function MaggiKhana(){
    console.log("Maggi khana shuru");
    setTimeout(()=>{
        console.log("Maggie khatam ")
    },2000)
}

MaggieLana(MaggiBanana) // Pehle maggi le aao 
// maggiBanana is callback of maggiLaana(maggiBanana shuru krna hai jab
// maggi ko le aaenge)
let arr=[1,5,6,2,0,8,4];
arr.sort((a,b)=>a-b);
console.log(arr)