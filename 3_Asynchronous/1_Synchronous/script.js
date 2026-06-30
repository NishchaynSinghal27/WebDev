//Asynchronous task run in parallel whereas in Synchronous all task performed simoultaneous

// 1. Print "Hello"
// 2. Wait for 5 seconds
// 3. Print "World"
//its a example of synch
function WaitASec(){
    let t1=new Date().getTime(); //initial time
    while(new Date().getTime()<t1+1000){}
}
function WaitNSec(n){
    for(let i=0;i<n;i++){
        WaitASec();
        console.log(i)
    }
}
console.log("Hello")
WaitNSec(5);
console.log("World")
//IMP REFER NOTEPAD NOTES