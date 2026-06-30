function solve(){
    var x="Hello World"
    console.log(x)
}
solve();
//console.log(x) //ReferenceError: x is not defined because x is in local variable

/* after hoist */
function solve(){
    var x;
    x="Hello World"
    console.log(x)
}
solve();