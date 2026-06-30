function say(){
    return function HelloWorld(n){
        console.log("HI " ,n)
    }
}

var hi=say();
hi("john")

function square(n){
    return function(){
        return ans=n*n
    }
}
var ans=square(5);
// dont print clg(ans)
console.log(ans())