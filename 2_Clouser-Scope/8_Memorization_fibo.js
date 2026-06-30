function fibo(n){
    var a=0;
    var b=1;
    for(let i=2;i<=n;i++){
        var c=a+b;
        a=b;
        b=c;
    }
    return a;
}
/*function fibonacci(n) {
    if (n == 0) return n;
    if (n == 1 || n == 2) return 1;

    let a = 0, b = 1, c = 1;

    for (let i = 0; i < n - 2; i++) {
        a = b;
        b = c;
        c = a + b;
    }
    return c;
}
    */
function memo(fn){
    var cache={}; //object
    return function(n){
        if(cache[n]){
        return cache[n]
    }
      let ans=fn(n);
      return cache[n]=fn(n)
    }
}
var ans=memo(fibo)
console.log(ans(5))