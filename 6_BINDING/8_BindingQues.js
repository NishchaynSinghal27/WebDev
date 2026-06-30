function hello(){
    console.log(this)
    let innerFun=()=>{ // innerfunction bana inside hello, toh yeh apne 
        // parent ke hi context ko use krega
        console.log("Inner Fun",this)
        // Arrow functions ke saath kabhi this ko use nhi krte hai hum log
    }
    innerFun()
}

let obj={a:1};
hello.call(obj)
// {a: 1}
// Inner fun {a: 1}