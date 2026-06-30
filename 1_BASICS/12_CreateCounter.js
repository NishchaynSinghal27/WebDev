/* Clouser is a function that remember its outer scope variable even after outer function is executed
-this is useful in JavaScript for data encapsulation, maintaining state and program function */
function createCounter(){
    let count=0;
    return function(){
        count++;
        return count;
    }
}
let counter=createCounter();
/* Closure :{cnt:0}
 function(){
        count++;
        return count;
    }
 */
console.log(counter())
console.log(counter())
console.log(counter())
console.log()
let counter1=createCounter();
/* Closure :{cnt:0}
 function(){
        count++;
        return count;
    }
 */
for(var i=1;i<4;i++){
    console.log(counter1())
}
//https://github.com/Kartik-Mathur/WebDev_LiveBatch-15Jan2025